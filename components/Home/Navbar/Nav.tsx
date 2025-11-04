
"use client"
import React, { useEffect, useState } from "react";
import { GrTechnology } from "react-icons/gr";
import { navLinks } from "../../../constant/constant";
import Link from "next/link";
import { HiBars3BottomRight } from "react-icons/hi2";

type Props = {
  openNav: () => void
}

export default function Nav({openNav}: Props) {
  const [navbg, setNavBg] = useState(false)

  useEffect(() => {
           const handler = () => {
            if(window.scrollY >= 90) setNavBg(true)
            if(window.scrollY < 90) setNavBg(false)
           }
          window.addEventListener("scroll", handler)

          return () => window.removeEventListener("scroll", handler)
  }, [])
  return (
    <>
      <div className={`transition-all ${navbg ? 'bg-white shadow-md' : 'fixed'} border border-red-500 duration-200 h-[12vh] z-[100] fixed w-full`}>
      <div className="flex items-center h-full justify-between w-[90%] xl:w-[80%] mx-auto">
        <div className="flex items-center border border-red-500 space-x-2">
          <div className="w-10 h-10 bg-blue-800 rounded-full flex items-center justify-center flex-col">
            <GrTechnology className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-xl hidden sm:block md:text-2xl text-blue-800 font-bold">TechDev</h1>
        </div>

        <div className="hidden lg:flex items-center space-x-10">
            {navLinks.map((link) => {
                return( 
                <Link 
                href={link.url} 
                key={link.id} 
                className="text-black
                 hover:text-rose-500 
                 font-semibold transition-all duration-200">
                <p>{link.label}</p>
                </Link>)
            })}
        </div>

        <div className="flex items-center space-x-4">
           <a href="#_" className="inline-flex items-center justify-center px-5 py-3 text-base font-medium text-center text-indigo-100 border border-indigo-500 rounded-lg shadow-sm cursor-pointer hover:text-white bg-gradient-to-br from-purple-500 via-indigo-500 to-indigo-500">
    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
    <span className="relative">Create Account</span>
</a>

            <HiBars3BottomRight onClick={openNav} className="w-8 h-8 cursor-pointer text-black lg:hidden"/>
        </div>
      </div>
       </div>
    </>
  );
}
