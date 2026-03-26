import { createClient } from '@supabase/supabase-js';

const supabaseUrl ='https://ngexmjkfuxwcwhjlmfer.supabase.co';
const supabaseKey = 'sb_publishable_78X6I6GpmhACKbFgk2DEdw_yO4PQLQk';

export const supabase = createClient(supabaseUrl, supabaseKey);