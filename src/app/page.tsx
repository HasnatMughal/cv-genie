"use client"

import Container from "@/components/Container";
import Logo from "@/components/Logo";
import PageContainer from "@/components/PageContainer";
import Link from "next/link";
import {LayoutDashboard} from "lucide-react"
import { useEffect, useState } from "react";

export default function Home(){
  
  return (<>
  <div className="min-h-screen w-full">
    <nav className="flex flex-row justify-between items-center p-4">
    <div className="">
      <Logo />
    </div>
    <ul className="flex flex-row gap-8 items-center">
      <Link href="#intro">Introduction</Link>
      <Link href="#features">Features</Link>
      <Link href="#about">About</Link>
      <Link href="#pricing">Pricing</Link>
    </ul>
    <ul className="flex flex-row gap-8 items-center">
      <Link href="/login">Login</Link>
      <Link href="/signup" className="bg-blue-500 hover:bg-blue-700 text-white px-4 py-3 rounded-xl">Get Started</Link>
    </ul>
 
    </nav>
    
    <section style={{height:"70vh"}} className="flex flex-col justify-center" id="intro">
      <PageContainer>
      <div className="grid grid-cols-2 ">
      <div className="">
        <h1 className="text-6xl font-semibold">Make your next career move count.</h1>
        <p className=""></p>
      </div>
      <div>
        
      </div>
      </div>
      </PageContainer>
    </section>
  </div>
  </>)
}