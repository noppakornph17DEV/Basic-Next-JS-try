'use client'
import { useState } from "react"
import { updateProduct } from "../actions/product";

interface BlogClientProps {
  slug: string;
  initialData: {
    id: string | number;
    product: string;
    price: string;
  };
}
//MAIN 
const BlogClient = ({initialData, slug}:BlogClientProps) => {
  const [name, setName] =useState(initialData.product)
  const [price, setPrice] =useState(initialData.price)
  const [isUpdating, setIsUpdating] = useState(false);

  const handleUpdate = async (e: React.FormEvent)=>{
    e.preventDefault();
    setIsUpdating(true)

    //
    const res = await updateProduct(slug, name, price)
    setIsUpdating(false)
    console.log('responePOST:', res)
    if(res?.success){
      console.log('POST OK')
      alert("อัปเดตสำเร็จ")
    } else {
      console.log('POST fail')
      alert("อัปเดตไม่สำเร็จ")
    }
  
      // const res = await fetch(`http://localhost:3000/api/products/${slug}`,{
      //   method:"PUT",
      //   headers:{ "content-Type":"application/json"},
      //   body: JSON.stringify({name, price})
      // })

      // const db = await prisma.products.findMany({where:slug})

      // if(res.ok){
      //   alert('OK')
      // }else{
      //   alert("Update data is fail")
      // }
  };

  //
  return(
    <div className="bg-black text-white min-h-screen p-6">
        <h1 className=" text-xl font-bold mb-4">Edit</h1>

        <form onSubmit={handleUpdate}>
          {/* PREVIEW */}
          <div className="bg-blue-600 mt-8 border-t rounded border-gray-800 p-4 mb-4">
            <p className="text-red-500 text-xl">Show Preview Edit</p>
            <p>ชื่อสินค้า: {name}</p>
            <p>ราคา: {price} บาท</p>
          </div>

          {/* <div className="grid grid-cols-[80px_1fr] gap-2  bg-blue-600 mt-8 border-t rounded p-4 mb-4 text-sm">
            <span className="text-gray-400 font-medium">ชื่อสินค้า:</span>
            <span>{name}</span>

            <span className="text-gray-400 font-medium">ราคา:</span>
            <span>{price} บาท</span>
          </div> */}
          <hr />

          <div className="mt-8">
            <label className="block text-sm mb-1">Product</label>
            <input type="text" value={name} onChange={(e)=>setName(e.target.value)} className="w-full p-2 rounded bg-gray-800 text-white border border-gray-700" required/>
          </div>

          <div>
            <label className="block text-sm mb-1">Price</label>
            <input type="text" value={price} onChange={(e)=>setPrice(e.target.value)} className="w-full p-2 rounded bg-gray-800 text-white border border-gray-700" required/>
          </div>

          <button type="submit" disabled={isUpdating} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 mt-4 rounded font-bold disabled:bg-gray-600">Save</button>

        </form>

    </div>

  )

};



// 
// const list = initialData.data;
//     const item = list.find((p: any) => String(p.id) === slug);
//     const [blog, setBlog] = useState(item);
//      if (!blog) return <div>Not found</div>;
//   return (
//     <div className="bg-black text-white p-4">
//       <h1>ITEM ID: {slug}</h1>
    
    
//       <input
//         className="bg-white text-black p-2"
//         value={blog.name}
//         onChange={(e) =>
//           setBlog({ ...blog, name: e.target.value })
//         }
//       />

//       <p>Price: {blog.price}</p>
//     </div>
//   )
// }
export default BlogClient