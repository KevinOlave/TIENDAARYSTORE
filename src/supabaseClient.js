import { createClient } from '@supabase/supabase-js';  

const supabaseUrl = 'https://nwodacxsljfarybmxbpw.supabase.co';  
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im53b2RhY3hzbGpmYXJ5Ym14YnB3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTgyMDQ5MjYsImV4cCI6MjA3Mzc4MDkyNn0.x8AetAmoA3kaOQCOrwpcGOft6grrsF6JxBYGWAy5Kz4';  

export const supabase = createClient(supabaseUrl, supabaseAnonKey);