import React from 'react'
import { Link } from 'react-router-dom'

export default function Home() {



  return (
    <>
      <div className=' hero d-flex flex-column align-items-center '>
        <Link to="/career">Join Barabari</Link>
        <p>We're a tech & design partner. Build products that matter.</p>
      <div>
          <p className='pt-5'>The Barabari Collectives is a technology and design company focused on creating
             impactful solutions that drive growth and innovation. We bring together diverse
              talent to build meaningful products, foster collaboration, and deliver value to
               businesses and communities.</p>
        <h4>This is all about us</h4>
               </div>
      </div>
</>
  )
}
