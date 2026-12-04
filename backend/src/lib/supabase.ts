import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config();
dotenv.config({ path: path.resolve(process.cwd(), '../.env') });

const supabaseUrl =
  process.env.SUPABASE_URL ||
  process.env.VITE_SUPABASE_URL ||
  'https://zcflvdwlxenheuitpguc.supabase.co';

const supabaseAnonKey =
  process.env.SUPABASE_ANON_KEY ||
  process.env.SUPABASE_PUBLISHABLE_KEY ||
  process.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpjZmx2ZHdseGVuaGV1aXRwZ3VjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTA5Mzk2NzMsImV4cCI6MjEwNjUxNTY3M30.GXTgSsEnJxPePiVtQtmIbNkfaYQS6I3SGQJSvEJa0uk';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
