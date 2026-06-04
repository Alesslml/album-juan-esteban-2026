import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://euevqmstrjkwoxommsys.supabase.co";
const SUPABASE_KEY = "sb_publishable_Vhf2FQvrDH0bCzPyEEYEkw_KvPf1Rq4";

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
