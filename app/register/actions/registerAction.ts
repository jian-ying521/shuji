'use server'
import { createClient } from '@supabase/supabase-js'
import { redirect } from 'next/navigation'

export async function signup(formData: FormData) {
  // 建立連線
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )

  // 1. 取得最基本的兩樣東西：帳號(Email) 與 密碼
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  // 2. 呼叫 Supabase 核心註冊功能
  const { error } = await supabase.auth.signUp({
    email,
    password,
  })

  if (error) {
    console.error('註冊失敗:', error.message)
    // 這裡為了保持「最基本」，失敗就不做特別處理，只印在後台
    return 
  }

  // 3. 成功後回首頁
  redirect('/')
}