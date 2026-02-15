import React from 'react';
import { Loader2 } from 'lucide-react';

const ServicesManager: React.FC = () => {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-light text-[#1a1a1a]">Services Management</h1>
                <button className="bg-[#D4AF37] text-white px-4 py-2 rounded-md hover:bg-[#c4a030] transition-colors">
                    Add Service
                </button>
            </div>
            <div className="bg-white p-8 rounded-xl border border-[#1a1a1a]/5 flex items-center justify-center min-h-[400px]">
                <div className="text-center text-[#1a1a1a]/40">
                    <p>Services management interface coming soon...</p>
                </div>
            </div>
        </div>
    );
};

export default ServicesManager;
