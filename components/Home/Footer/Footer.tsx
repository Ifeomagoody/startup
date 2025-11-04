
import React from 'react'
import { FaDribbble, FaFacebook, FaTwitter } from 'react-icons/fa'

export default function Footer() {
  return (
    <>
     <div className='pt-16 pb-16'>
        <div className='w-[80%] mx-auto items-start grid-cols-1 sm:grid-cols-2 grid md:grid-cols-2 lg:grid-cols-4 '>
            <div className='space-y-5'>
                <h1 className='text-lg font-bold'>Solution</h1>
                <p className='text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950'>Enterprise</p>
                <p className='text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950'>By Work flow</p>
                <p className='text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950'>By Team</p>
            </div>
            <div className='space-y-5'>
                <h1 className='text-lg font-bold'>Company</h1>
                <p className='text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950'>About Us</p>
                <p className='text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950'>News & Press</p>
                <p className='text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950'>Our Customer</p>
                <p className='text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950'>Leadership</p>
                <p className='text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950'>Careers</p>
            </div>
            <div className='space-y-5'>
                <h1 className='text-lg font-bold'>Resources</h1>
                <p className='text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950'>Blog</p>
                <p className='text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950'>Webinar & Events</p>
                <p className='text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950'>Podcasts</p>
                <p className='text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950'>E-book & Guides</p>
            </div>
            <div className='space-y-5'>
                <div className='mt-6'>
                      <h1 className='text-sm text-gray-600'>Mobile Number</h1>
                      <h1 className='text-base font-bold text-blue-950 mt-1'>+234 805 678 9876</h1>
                </div>
                <div className='mt-6'>
                      <h1 className='text-sm text-gray-600'>Our Email</h1>
                      <h1 className='text-base font-bold text-blue-950 mt-1'>example@gmail.com</h1>
                </div>
            </div>
        </div>
        
        <div className='mt-8 w-[80%] mx-auto border-t pt-8 gap-10 flex flex-col md:flex-row justify-between items-center text-gray-600 text-sm'>
            <p className='text-center md:text-left '>Copyright ©  2024 Webdev. All rights reserved</p>
        <div className='flex items-center space-x-4 mt-4 md:mt-0'>
            <span>Social: </span>
            <span><FaFacebook className='text-gray-500 hover:text-gray-800'/></span>
            <span><FaTwitter className='text-gray-500 hover:text-gray-800'/></span>
            <span><FaDribbble className='text-gray-500 hover:text-gray-800'/></span>
        </div>
        </div>
    </div> 
    </>
  )
}
