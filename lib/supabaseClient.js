import { createClient } from '@supabase/supabase-js'

// 讀取環境變數
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// 建立並匯出
export const supabase = createClient(supabaseUrl, supabaseKey)