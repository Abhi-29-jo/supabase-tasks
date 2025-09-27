import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import 'react-native-url-polyfill/auto';

const supabaseUrl = "https://fppomcnqejxmopqkcufh.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZwcG9tY25xZWp4bW9wcWtjdWZoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg5NjQ2MTEsImV4cCI6MjA3NDU0MDYxMX0.kLJUZmmxFPTtW4y_sF3ga0bnF10CKHy7h6EjfyyTrF0";

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error("Supabase URL or Anon Key is missing from .env file");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
