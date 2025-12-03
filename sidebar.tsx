"use client";
import { ReactNode, useEffect, useState} from "react";
import Link from "next/link";


type SidebarProps = {
    children: ReactNode;
    title: string;
};
export default function Sidebar({ children, title }: SidebarProps) {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <>
            <div className="bg-black  text-white flex justify-center it p-5 relative">
                <div className="hidden md:inline flex-cols ml-200"> 
                    <Link href="/" className=" p-4 hover:text-orange-300 transition-colors duration-300 ease-in-out text-xl font-semibold ml-6">
                    Home
                    </Link>
                    <Link href="/profil" className="p-4 hover:text-orange-350 transition-colors duration-300 ease-in-out text-xl font-semibold ml-6">
                    Profil       
                    </Link>
                    <Link href="/berita" className="p-4 hover:text-orange-350 transition-colors duration-300 ease-in-out text-xl font-semibold ml-6">
                    Berita
                    </Link>
                </div>
            </div>
            {isOpen ?(
                <button onClick={() => setIsOpen(false)} className="md:hidden absolute right-6 top-2
                text-sm font-bold ml-6">
                       x
                </button>
            ):(
                 <button onClick={() => setIsOpen(true)} className="md:hidden absolute right-6 top-2 
                text-sm font-bold">
                       Menu
                </button>
            )}
            {isOpen && (
             <div className="md-hidden">
                <div className="hidden md:inline">
                <Link href="/" className="p-4 hover:bg-red-800 text-2xl font-bold">Home</Link>
                <Link href="/profil" className="p-4 hover:bg-red-800 hover:text-white text-2xl font-bold">Profil</Link>
                <Link href="/berita" className="p-4 hover:bg-red-800 text-2xl font-bold">Berita</Link>
                </div>
             </div>
                )
            }
             <div className="text-2x1">{title}</div>
                <div className="mt-8">
                    {children}
                </div>
             
        

        </>
    );
}