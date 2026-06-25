import { NextRequest } from "next/server";
import { prisma } from "@/app/lib/prisma"

interface RouteParams {
  params: Promise<{ id: string }>;
}

// const db= [
//     {id:1, name:"Shoe",price:2000},
//     {id:2, name:"Boots",price:1300},
//     {id:3, name:"Slip",price:500},
//   ]

//api/products/[id] GET  PARAMs
export async function GET(request: NextRequest, { params }:RouteParams){
    const data = await prisma.products.findMany()
    const param = await params; 
    const id = param.id;
    const prodID = parseInt(param.id)
    const product = data.find((i)=>i.id === prodID)
    //consol.log()
    if (!product) {
        return Response.json({
            success: false,
            message: "Product not found"
        }, { status: 404 }); 
    }
    return Response.json({
        success:true,
        id:id,
        product:product.product,
        price:product.price
    })
}