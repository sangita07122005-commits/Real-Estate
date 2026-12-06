import React from 'react'
import { motion } from 'framer-motion'
import { assets } from '../assets/assets'

const stats = [
  ['10+', 'Years of Excellence'],
  ['12+', 'Projects Completed'],
  ['20+', 'Mn. Sq. Ft. Delivered'],
  ['25+', 'Ongoing Projects'],
]

const About = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 200 }}
      transition={{ duration: 1.5 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className='flex flex-col items-center justify-center container mx-auto p-14 md:px-20 lg:px-32 w-full overflow-hidden'
      id='About'
    >
      <h1 className='text-2xl sm:text-4xl font-bold mb-2'>
        About <span className='underline underline-offset-4 decoration-1 font-light'>Our Brand</span>
      </h1>
      <p className='text-gray-500 max-w-80 text-center mb-8'>Passionate About Properties, Dedicated to Your Vision</p>

      <div className='flex flex-col md:flex-row items-center md:items-start md:gap-20'>
        <img src={assets.brand_img} alt='' className='w-full sm:w-1/2 max-w-lg' />
        <div className='flex flex-col items-center md:items-start mt-10 text-gray-600'>
          <div className='grid grid-cols-2 gap-6 md:gap-10 w-full 2xl:pr-28'>
            {stats.map(([num, label]) => (
              <div key={label}>
                <p className='text-4xl font-medium text-gray-800'>{num}</p>
                <p>{label}</p>
              </div>
            ))}
          </div>
          <p className='my-10 max-w-lg'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Rerum, molestias nemo? Obcaecati, voluptates reprehenderit facilis ab placeat voluptatem consequuntur.
          </p>
          <button className='bg-blue-600 text-white px-8 py-2 rounded'>Learn more</button>
        </div>
      </div>
    </motion.div>
  )
}

export default About