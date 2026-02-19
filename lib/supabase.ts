import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://pdrqopcqpsyxstqwjcar.supabase.co';
const supabaseKey = 'sb_publishable_XW1n4b548Jc9luRKQwGQRQ_IW7GYGL-';

export const supabase = createClient(supabaseUrl, supabaseKey);

// Helper for user persistence (using simulated telegram ID as primary key)
export const saveUserData = async (userId: string, state: any) => {
  const { data, error } = await supabase
    .from('profiles')
    .upsert({ 
      id: userId, 
      state_data: state, 
      updated_at: new Date().toISOString() 
    });
  return { data, error };
};

export const loadUserData = async (userId: string) => {
  const { data, error } = await supabase
    .from('profiles')
    .select('state_data')
    .eq('id', userId)
    .single();
  return { data, error };
};