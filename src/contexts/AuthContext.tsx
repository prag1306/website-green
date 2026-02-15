import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { supabase } from '@/lib/supabase';

export interface User {
    id: string;
    name: string;
    email: string;
    role: 'client' | 'admin';
    phone?: string;
    created_at?: string;
}

interface AuthContextType {
    user: User | null;
    loading: boolean;
    login: (email: string, password: string) => Promise<{ error?: string; user?: User }>;
    register: (name: string, email: string, phone: string, password: string) => Promise<{ error?: string }>;
    logout: () => void;
    updateProfile: (updates: Partial<Pick<User, 'name' | 'phone'>>) => Promise<{ error?: string }>;
    isAuthenticated: boolean;
    isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    loading: true,
    login: async () => ({ error: 'Not initialized' }),
    register: async () => ({ error: 'Not initialized' }),
    logout: () => { },
    updateProfile: async () => ({ error: 'Not initialized' }),
    isAuthenticated: false,
    isAdmin: false,
});

export const useAuth = () => useContext(AuthContext);

// SHA-256 hash using Web Crypto API
async function hashPassword(password: string): Promise<string> {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

// Helper: convert a DB row to our User interface
function dbRowToUser(row: any): User {
    const meta = row.raw_user_meta_data || {};
    return {
        id: row.id,
        name: meta.name || '',
        email: row.email,
        role: meta.role || 'client',
        phone: row.phone || meta.phone || '',
        created_at: row.created_at,
    };
}

const SESSION_KEY = 'restorerover_session';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    // Ensure users table and seed admin
    const initAuth = useCallback(async () => {
        try {
            // Check for existing session in localStorage
            const stored = localStorage.getItem(SESSION_KEY);
            if (stored) {
                try {
                    const sessionUser: User = JSON.parse(stored);
                    // Verify user still exists in DB
                    const { data } = await supabase
                        .from('users')
                        .select('*')
                        .eq('id', sessionUser.id)
                        .single();
                    if (data) {
                        setUser(dbRowToUser(data));
                    } else {
                        localStorage.removeItem(SESSION_KEY);
                    }
                } catch {
                    localStorage.removeItem(SESSION_KEY);
                }
            }

            // Seed default admin if not exists
            const { data: existingAdmin } = await supabase
                .from('users')
                .select('id')
                .eq('email', 'admin@restorerover.com')
                .maybeSingle();

            if (!existingAdmin) {
                const hash = await hashPassword('Admin@123');
                await supabase.from('users').insert({
                    email: 'admin@restorerover.com',
                    encrypted_password: hash,
                    phone: '+91 98765 43210',
                    raw_user_meta_data: { name: 'Admin', role: 'admin' },
                });
            }

            // Seed Shishir Silveru admin account if not exists
            const { data: existingShishir } = await supabase
                .from('users')
                .select('id')
                .eq('email', 'shishir@restorerover.com')
                .maybeSingle();

            if (!existingShishir) {
                const hash = await hashPassword('Shishir@123');
                await supabase.from('users').insert({
                    email: 'shishir@restorerover.com',
                    encrypted_password: hash,
                    phone: '+91 99999 88888',
                    raw_user_meta_data: { name: 'Shishir Silveru', role: 'admin' },
                });
            }
        } catch (err) {
            console.error('Auth init error:', err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        initAuth();
    }, [initAuth]);

    const login = async (email: string, password: string): Promise<{ error?: string; user?: User }> => {
        try {
            const hash = await hashPassword(password);
            const { data, error } = await supabase
                .from('users')
                .select('*')
                .eq('email', email.toLowerCase().trim())
                .eq('encrypted_password', hash)
                .single();

            if (error || !data) {
                return { error: 'Invalid email or password' };
            }

            const userData = dbRowToUser(data);
            setUser(userData);
            localStorage.setItem(SESSION_KEY, JSON.stringify(userData));
            return { user: userData };
        } catch (err: any) {
            return { error: err.message || 'Login failed' };
        }
    };

    const register = async (
        name: string,
        email: string,
        phone: string,
        password: string
    ): Promise<{ error?: string }> => {
        try {
            // Check if email already exists
            const { data: existing, error: lookupError } = await supabase
                .from('users')
                .select('id')
                .eq('email', email.toLowerCase().trim())
                .maybeSingle();

            if (lookupError) {
                console.error('Registration lookup error:', lookupError);
                return { error: lookupError.message || 'Registration failed' };
            }

            if (existing) {
                return { error: 'An account with this email already exists' };
            }

            const hash = await hashPassword(password);
            const { data, error } = await supabase
                .from('users')
                .insert({
                    email: email.toLowerCase().trim(),
                    encrypted_password: hash,
                    phone: phone.trim(),
                    raw_user_meta_data: { name: name.trim(), role: 'client' },
                })
                .select('*')
                .single();

            if (error) {
                console.error('Registration insert error:', error);
                return { error: error.message || 'Registration failed' };
            }
            if (!data) return { error: 'Registration failed — no data returned' };

            const userData = dbRowToUser(data);
            setUser(userData);
            localStorage.setItem(SESSION_KEY, JSON.stringify(userData));
            return {};
        } catch (err: any) {
            console.error('Registration catch error:', err);
            return { error: err.message || 'Registration failed' };
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem(SESSION_KEY);
    };

    const updateProfile = async (
        updates: Partial<Pick<User, 'name' | 'phone'>>
    ): Promise<{ error?: string }> => {
        if (!user) return { error: 'Not authenticated' };
        try {
            // Build the DB-level update
            const dbUpdates: any = {};
            if (updates.phone !== undefined) {
                dbUpdates.phone = updates.phone;
            }
            if (updates.name !== undefined) {
                // Merge into raw_user_meta_data
                const { data: current } = await supabase
                    .from('users')
                    .select('raw_user_meta_data')
                    .eq('id', user.id)
                    .single();
                const currentMeta = current?.raw_user_meta_data || {};
                dbUpdates.raw_user_meta_data = { ...currentMeta, name: updates.name };
            }

            const { error } = await supabase
                .from('users')
                .update(dbUpdates)
                .eq('id', user.id);
            if (error) throw error;
            const updated = { ...user, ...updates };
            setUser(updated);
            localStorage.setItem(SESSION_KEY, JSON.stringify(updated));
            return {};
        } catch (err: any) {
            return { error: err.message || 'Update failed' };
        }
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                register,
                logout,
                updateProfile,
                isAuthenticated: !!user,
                isAdmin: user?.role === 'admin',
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};
