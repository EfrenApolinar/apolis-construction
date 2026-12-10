"use client";
import Link from "next/link";
import {useState} from "react";


const navLinks = [
    {label: "Company", href:"/about"},
    {label: "Services", href:"/services"},
    //{label: "Gallery", href:"/gallery"}, // hidden until we have projects to show
    
];

export default function Header(){
    const [isMenuOpen, setMenuOpen]  =useState(false);

    return (
        <header className =" fixed top-0 left-0 w-full z-50 bg-zinc-950/40 backdrop-blur-md">
            <div className = "max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
                <Link href = "/" className ="flex items-center gap-3">
                <img src="/apolis_logo.png" alt ="Apolis Construction logo" className="h-15 w-auto"/>
                <img 
                src ="/apolis_wordmark.png"
                alt="Apolis Construction wordmark"
                className="h-6 md:h-8 w-auto"
                />
                </Link>
                {/*destop nav */}
                <nav className= "hidden md:flex items-center gap-8">
                    {navLinks.map((link)=>(
                        <Link 
                        key ={link.href}
                        href ={link.href}
                        className = "text-sm text-white hover:text-black transition-colors">
                            {link.label}
                        </Link>
                    ))}
                    <Link
                    href="/quotes"
                    className="bg-zinc-100 hover:bg-white text-zinc-900 text-sm font-semibold uppercase px-6 py-2.5 rounded-full transition-colors">
                        Request a Quote
                    </Link>
                 </nav>

                    {/*mobile menu button */}
                    <button
                    type ="button"
                    onClick = {() => setMenuOpen(!isMenuOpen)}
                    className = "md:hidden p-2 text-white"
                    aria-label = {isMenuOpen ? "Close menu" : "Open Menu"}
                    aria-expanded = {isMenuOpen}
                    >
                        {isMenuOpen ?(
                            <svg width ="24" height ="24" viewBox = "0 0 24 24" fill = "none" stroke = "currentColor" strokeWidth="2">
                                <path d = "M6 6l12 12M18 6L6 18" />
                            </svg>
                        ):(
                            <svg width ="24" height = "24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d= "M4 7h16M4 12h16M4 17h16" />
                            </svg>
                        )}
                    </button>
            </div>

            {/*mobile dropdown*/}
            {isMenuOpen && (
                <nav className = "md:hidden border-t border-white/10 px-6 pb-6">
                    {navLinks.map((link) =>(
                        <Link
                        key = {link.href}
                        href ={link.href}
                        onClick ={() => setMenuOpen(false)}
                        className = "block py-4 text-lg text-white border-b border-white/10"
                        >
                            {link.label}
                        </Link>
                    ))}
                    <Link
                        href = "/quotes"
                        onClick ={() => setMenuOpen(false)}
                        className = "mt-6 block text-center bg-zinc-900 text-sm font-semibold uppercase px-6 py-3 rounded-full"
                        >
                            Request a Quote
                        </Link>
                </nav>
            )}
        </header>
    );   
}