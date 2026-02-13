import { createClient } from '@supabase/supabase-js';


// Initialize database client
const supabaseUrl = 'https://mwusetlxqprtznjlqbjb.databasepad.com';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6IjU2MDkwYTBjLWYxMGYtNGQ3ZS05MWEyLTk2MGQ5MThlYzFjMyJ9.eyJwcm9qZWN0SWQiOiJtd3VzZXRseHFwcnR6bmpscWJqYiIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzcwODc2MDE0LCJleHAiOjIwODYyMzYwMTQsImlzcyI6ImZhbW91cy5kYXRhYmFzZXBhZCIsImF1ZCI6ImZhbW91cy5jbGllbnRzIn0.lzkdC69J8adeiEhFhpmHwUa0Im2H3eSAVE-RBuvEaPs';
const supabase = createClient(supabaseUrl, supabaseKey);


export { supabase };