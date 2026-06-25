// const products= [
//     {id:1, name:"Shoe",price:2000},
//     {id:2, name:"Boots",price:1300},
//     {id:3, name:"Slip",price:500},
// ]
//API/route .ts
import { prisma } from "@/app/lib/prisma"


//route GET
export async function GET(){
    const data = await prisma.products.findMany({orderBy:{id:"asc"}})
    return Response.json({
        success:true,
        data:data
    })
}

// export async function POST(req) {
//   const body = await req.json();

//   // ตรวจสอบรหัสผ่าน
//   // query database
//   // return result
// }