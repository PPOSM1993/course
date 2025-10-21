"use client"
import React from 'react'
 
const ContactPage = () => {
  return (
    <>
      <div className="grid grid-rows-[20px_1fr] h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-white">
        <div className="flex flex-col items-center justify-center py-8">
          {" "}
          <button
            onClick={() => alert("Hello!")}
            className='bg-blue-500 hover:bg-blue-700 text-white font-bold rounded px-7 py-2 m-2'
          >
            Click Me
          </button> {""}
        </div>
      </div>
    </>
  )
}

export default ContactPage
