import Link from "next/link"
import { headers } from "next/headers";

interface Product {
  id: string | number;
  name: string;
  price: number | string;
}

interface ApiResponse {
  success: boolean;
  data: Product[]; // 👈 Array จริงๆ ซ่อนอยู่ในนี้
}

async function getBlog():Promise<ApiResponse>{
    const res = await fetch('http://localhost:3000/api/products', {cache: "no-store"})
    if(!res.ok){
        throw new Error('Fetching is fail')
    }
    return res.json()
}
const BlogPage = async () => {
    const respone = await getBlog();
    const data = respone.data;
    console.log('data:', data)  ///[]
    // const headerRequest = await headers()
    // const userHeader = headerRequest.get("userIden")
    // const user = userHeader ? JSON.parse(userHeader): null
    // console.log('header User:', user)
  return (
    <div className="p-8">
        <h1 className="text-2xl font-bold mb-4">Blog Detail</h1>
        {data.map((p)=>(
          <div key={p.id} className="rounded-lg border p-4 mb-4">
              <h3 className="text-xl font-semibold">{p.product}</h3>
              <p className="mt-4">{p.price}</p>
              <Link 
              href={`/manage/blogs/${p.id}`}
              className="mt-4  inline-block rounded bg-black p-4  text-white"
              >Detail</Link>
          </div>
        ))
        }
    </div>

  );
}
export default BlogPage