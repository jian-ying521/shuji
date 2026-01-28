import { signup } from './actions/registerAction'

export default function RegisterPage() {
  return (
    <div style={{ padding: '50px' }}>
      <h1>Supabase 基本註冊</h1>
      
      <form action={signup} style={{ display: 'flex', flexDirection: 'column', gap: '15px', maxWidth: '300px' }}>
        
        <label>Email (帳號)</label>
        <input name="email" type="email" required placeholder="例如: user@example.com" />

        <label>密碼</label>
        <input name="password" type="password" required placeholder="至少 6 位數" />

        <button type="submit">註冊</button>
      </form>
    </div>
  )
}