'use server'

import { prisma } from "../lib/prisma"

//Update Product

export async function updateProduct(id:string|number, name:string,price:string){
    try{
        const result = await prisma.products.update({
            where:{ id:Number(id) }, data:{ product:name, price:price}});
            console.log('server is updated')
        return { success: true, data: result }


    }catch(err){
        console.log(err)
        return { success: false }
    }
}