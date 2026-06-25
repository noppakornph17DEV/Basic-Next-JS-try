
import BlogClient from "@/app/components/BlogClient";

interface PageProps {
    params: Promise<{ slug: string }>
}

async function getBlog(slug: string){
    const res = await fetch(`http://localhost:3000/api/products/${slug}`)
    if(!res.ok){
        // throw new Error('fecthing is fail')
        return null;
    }
    const data = await res.json();
    console.log('respone:', data)
    return data
}

const BlogPage_Slug = async ({params}:PageProps) => {
        const {slug} = await params;
        const data = await getBlog(slug);
        if (!data) {
        return (
            <div className="bg-black text-white p-4 font-bold min-h-screen">
                ❌ ไม่พบข้อมูลสินค้ารหัส: {slug} ในระบบ
            </div>
          );
        }
        console.log("slug:", slug); 
        console.log("result:", data); // :{ "success": true, "id": "3", "product": "Slip", "price": 500 }

  return (
    <BlogClient  initialData={data} slug={slug}/>
    // <>
    //   <div className="bg-black font-blod p-4 text-white ">BLOGER :{ slug } </div>
    //   <div className="bg-black font-blod p-4 text-white ">Product name :{ data.product } </div>
    //   <div className="bg-black font-blod p-4 text-white ">Product Price :{ data.price } </div>
    //   <div className="bg-black font-blod p-4 text-white ">Result raw data :{ JSON.stringify(data, null, 2) } </div>
    // </>
  )
}

export default BlogPage_Slug