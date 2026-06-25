"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";


const Navbar = () => {
  const pathname = usePathname();
  const navlinks =[
    {name:"Home", href:"/"},
    {name:"About", href:"/about"},
    {name:"Products", href:"/products"},
    {name:"Contact", href:"/contact"},
    {name:"Posts", href:"/posts"},
    {name:"Blogs", href:"/manage/blogs"},
    
  ]


  return (
    <nav className="flex gap-4 border-b p-4">
        {navlinks.map((link)=>{
          const isActive = pathname === link.href;
          return(
            <Link key={link.href}
            href={link.href}
            className={isActive? "font-bold text-blue-600" : "text-gray-600 hover:text-black"}>
              {link.name}
            </Link>
          )
        })}
    </nav>
  )
}
export default Navbar