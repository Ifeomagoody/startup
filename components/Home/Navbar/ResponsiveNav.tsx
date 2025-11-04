
"use client"
import React, { useState } from 'react'
import Nav from './Nav'
import MobileNav from './MobileNav'


export default function Responsive() {
  const [showNav, setShowNav] = useState(false)

  const openNavHandler = () => setShowNav(true)
  const closeNavHandler = () => setShowNav(false)

  return (
    <>
    <h1 className='text-3xl text-blue-500'>I am the Responsive Nav</h1>
      <Nav openNav={openNavHandler}/>
      <MobileNav showNav={showNav} closeNav={closeNavHandler}/>
    </>
  )
}
