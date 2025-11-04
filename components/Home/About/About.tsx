
import Image from 'next/image'
import React from 'react'
import BoxText from '../../Helper/BoxText'

export default function About() {
  return (
    <>
      <div className='pt-16 pb-16'>
          <div className='w-[80%] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center'>
              <div className=''>
                   <Image 
                   src="/image/about.png"
                   alt='about'
                   width={600}
                   height={600}
                   />
              </div>

              <div data-aos="zoom-in" data-aos-anchor-placement="top-center">
                    <BoxText>About Us</BoxText>
                   {/* <h1 className='border-2 px-4 w-fit rounded-lg bg-gray-100 py-1 text-[#f68967] font-bold '></h1> */}
                    <h1 className='text-2xl sm:text-3xl font-bold text-grayy-900 mt-3 leading-[2.3rem] sm:leading-[3rem] '>Everything You Need To Grow Your Business</h1>
                    <p className='mt-3 leading-relaxed text-sm sm:text-base text-gray-700'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus fugit vero voluptatum ea aspernatur aliquid excepturi molestiae cum atque alias.</p>
                   <button className='mt-5 text-[#f68967] font-bold pb-1 border-b-1 border-[#f68967] '>Learn More $#8594;</button>
                  <div className='mt-8 border-l-2 border-gray-200'>
                      <div className='ml-6'>
                        <p className='text-gray-700 font-medium'>&quot The many integrations that can be linked really help me see data from other  tools I use &quot</p>
                      <div className='flex items-center space-x-6 mt-6'>
                        <Image 
                        src="/images/u1.jpg"
                        alt='User'
                        width={40}
                        height={40}
                        className='rounded-full'
                        />
                        <div>
                          <p className='font-medium'>Jessica Doe</p>
                          <p className='text-gray-700 text-sm'>Web Developer @TechDev</p>
                        </div>

                      </div>
                      </div>
                  </div>
              </div>
          </div>
      </div>
    </>
  )
}
