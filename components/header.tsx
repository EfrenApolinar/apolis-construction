"use client";
import Link from "next/link";
import {useState} from "react";


const navLinks = [
    {label: "Company", href:"/about"},
    {label: "Services", href:"/services"},
    //{label: "Gallery", href:"/gallery"}, // hidden until we have projects to show
    
];

export default function Header(){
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
            </div>
        </header>
    );   
}