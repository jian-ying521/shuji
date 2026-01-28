import { supabase } from '../lib/supabaseClient';

// 讓 Next.js 知道這個頁面不快取，每次都抓最新資料
export const revalidate = 0;

export default async function Home() {
  // 1. 向 Supabase 資料庫請求資料
  const { data: brigades, error } = await supabase
    .from('brigades')
    .select('*')
    .order('id', { ascending: true });

  // 如果抓取失敗，在後台顯示錯誤
  if (error) {
    console.error('資料讀取失敗:', error);
  }

  return (
    <main className="min-h-screen p-8 bg-gray-50 text-gray-800">
      {/* 標題區塊 */}
      <div className="max-w-2xl mx-auto text-center mb-12">
        <h1 className="text-4xl font-bold mb-4 text-blue-900">
          歡迎來到法名註冊系統
        </h1>
        <p className="text-lg text-gray-600">
          請確認您所屬的大隊，並準備進行註冊。
        </p>
      </div>

      {/* 資料列表區塊 */}
      <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold mb-4 border-b pb-2">
          目前已建立的大隊：
        </h2>
        
        <ul className="space-y-3">
          {/* 判斷有沒有資料 */}
          {brigades && brigades.length > 0 ? (
            brigades.map((brigade: any) => (
              <li 
                key={brigade.id} 
                className="p-3 bg-blue-50 rounded hover:bg-blue-100 transition duration-200 flex items-center"
              >
                <span className="w-8 h-8 flex items-center justify-center bg-blue-500 text-white rounded-full mr-3 text-sm">
                  {brigade.id}
                </span>
                <span className="font-medium text-lg">
                  {brigade.name}
                </span>
              </li>
            ))
          ) : (
            <li className="text-red-500 p-3 bg-red-50 rounded">
              ⚠️ 目前讀取不到資料。
              <br/>
              <span className="text-sm text-gray-500">
                請確認 1. Supabase 資料庫已有資料 (brigades 表) <br/>
                2. .env.local 檔案內的金鑰設定正確。
              </span>
            </li>
          )}
        </ul>
      </div>
    </main>
  );
}