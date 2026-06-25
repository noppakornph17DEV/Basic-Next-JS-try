"use server"
import { SignJWT, importJWK } from "jose"
import { cookies } from "next/headers"

export default async function login(prevState:{ message: string }, formData: FormData){
    const email = formData.get('email')
    const password = formData.get('password')
//   return {email:email ,password: password}
    // console.log('ข้อมูลที่ส่งมาถึงเซิร์ฟเวอร์:', { email, password })
    if(email !== 'toon' || password !== '123'){
        return { message : 'Login is fail'}
    }
     
    //Passed
    // const secretJWK = {k:process.env.JOSE_SECRET}
    console.log(process.env.JOSE_SECRET);
    const secretKey= new TextEncoder().encode(process.env.JOSE_SECRET);
    const token = await new SignJWT({email: String(email)})
        .setProtectedHeader({ alg: "HS256" })
        .setIssuedAt()
        .setExpirationTime("1h")
        .sign(secretKey);

    // console.log(email, password)
    console.log('token', token)
    const cookieStore = await cookies();
    cookieStore.set('token', token ,{
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60*60,
    });
    
    return {
        message: "Login success",
    };
}