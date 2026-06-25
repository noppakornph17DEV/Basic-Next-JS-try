import Link from "next/link";
import { prisma } from "../lib/prisma";

// type Product ={
//   id:number;
//   name:string;
//   price:number;
// }

// async function getProducts():Promise<Product[]>{
//   return [
//     {id:1, name:"Shoe",price:2000},
//     {id:2, name:"Boots",price:1300},
//     {id:3, name:"Slip",price:500},
//   ]
// }

const Products = async () => {
  // const products = await getProducts();
  const products = await prisma.products.findMany();

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">รายการสินค้า</h1>
      <div className="mt-6 grid gap-4">
        {products.map((p)=>(
          <div key={p.id} className="rounded-lg border p-4">
              <h3 className="text-xl font-semibold">{p.product}</h3>
              <p className="mt-4">{p.price}</p>
              <Link 
              href={`/products/${p.id}`}
              className="mt-4  inline-block rounded bg-black p-4  text-white"
              >Detail</Link>
          </div>
        )

        )}
      </div>
      
    </main>
  )
}
export default Products