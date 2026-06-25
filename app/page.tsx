// import Image from "next/image";
import Counter from "./components/Counter";
import TestPage from "./test/page";
import { prisma } from './lib/prisma' 

// export default function Home() {
//   return (
//     <main className="bg-blue p-8">
//         <h3 className="text-2xl font-bold">Hello</h3>
//         <p className="mt-4">welcome to Development Next Js</p>

//         <Counter />

//         <TestPage/>
//     </main>
//   );
// }


export default async function HomePage() {
  // 🚀 สั่งดึงข้อมูลจากตาราง products ทั้งหมดใน PostgreSQL
  const products = await prisma.products.findMany()

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>รายการสินค้าในร้าน (Next.js + Prisma)</h1>
      <hr style={{ margin: '1.5rem 0' }} />
      
      {products.length === 0 ? (
        <p style={{ color: '#888' }}>
          ยังไม่มีสินค้าในระบบ ลองไปยันคำสั่ง INSERT ในฐานข้อมูลดูก่อนนะ!
        </p>
      ) : (
        <div style={{ display: 'grid', gap: '1rem' }}>
          {products.map((item) => (
            <div 
              key={item.id} 
              style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '8px' }}
            >
              <h2 style={{ margin: '0 0 0.5rem 0' }}>{item.product}</h2>
              <p style={{ margin: '0 0 0.5rem 0', color: '#0070f3', fontWeight: 'bold' }}>
                ราคา: {item.price} บาท
              </p>
              <p style={{ margin: 0, color: '#666', fontSize: '0.9rem' }}>
                {item.detail || 'ไม่มีรายละเอียดสินค้า'}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
