import { createClient } from '@supabase/supabase-js';

const supabaseUrl = "https://iufioapvvedfpxllbaxi.supabase.co";
const supabaseAnonKey = "sb_secret_PpI2npXPknGNsHXQ_7MItw_mdZulT9geyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml1ZmlvYXB2dmVkZnB4bGxiYXhpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg0MTE1OTUsImV4cCI6MjA4Mzk4NzU5NX0.hmD6ZmJVxlThWCxxkPUk9SUnf6GRLCfTWjwkmSx2ATQ";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
