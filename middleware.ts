import { NextResponse } from 'next/server';
import { NextRequest } from 'next/server';
import { jwtVerify } from "jose"


export async function middleware(request: NextRequest) {
    console.log('middleware')
    console.log('Path ที่เข้ามาคือ:', request.nextUrl.pathname);
    const token = request.cookies.get('token')?.value;
    
    if (!token) {
        return NextResponse.redirect(new URL("/login", request.url));
    }
    // START 
    try{
        const secretKey = new TextEncoder().encode(process.env.JOSE_SECRET);
        const { payload} = await jwtVerify(token, secretKey)
        console.log(payload); //{ email: 'toon', iat: 1782148197, exp: 1782151797 }
        //check
        if(payload.email !== 'toon'){
            throw new Error('Email is wrong')
        }
        const requestHeader = new Headers(request.headers)
        //create headers
        requestHeader.set('userIden', JSON.stringify({email: payload.email}))
        const respon = NextResponse.next({request:{headers:requestHeader,},})
        
    }catch(err){
        console.error("JWT verify failed:", err);
        return NextResponse.redirect(new URL("/login", request.url));
    }
    //PASSED
    
    return NextResponse.next();
}   
//if user(not token) url = /manage/blog  => kick to '/'
export const config = { matcher: ['/manage/blogs', '/manage/blogs/:path*'],}