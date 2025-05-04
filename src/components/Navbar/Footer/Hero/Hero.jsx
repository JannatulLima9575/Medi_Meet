import React, { useState } from 'react';
import bannerImage from '../../../../assets/hero.png'

const Hero = ({handleSearch}) => {

    //search function
    const [searchText, setSearchText] = useState('')
    //    console.log(searchText)

    return (
<div className="flex justify-center items-center py-10 md:min-h-screen bg-gradient-to-b from-gray-100 to-white p-4">
  <div className="w-full max-w-7xl rounded-2xl border border-white/100 bg-white/5 p-6 md:p-10">
    <div className="text-center">
      <h1 className="text-2xl sm:text-4xl lg:text-6xl text-gray-800 font-bold leading-tight">
        Dependable Care, Backed by Trusted Professionals.
      </h1>
      <p className="py-4 text-sm sm:text-base text-gray-600">
        Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. 
        Whether it's a <br className="hidden md:inline" />routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.
      </p>

      <form 
        onSubmit={(e)=>{
          handleSearch(e, searchText)
          setSearchText('')
        }}
        className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-4"> 
        <input
          value={searchText}
          onChange={e=>setSearchText(e.target.value)}
          className="w-full sm:w-1/2 p-2 bg-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300 rounded"
          type="text"
          placeholder="Search any doctor..."
        />
        <button
          type='submit'
          className="btn btn-primary w-full sm:w-auto"
        >
          Search Now
        </button>
      </form>

      <div className="flex flex-col md:flex-row justify-center items-center gap-5 mt-10">
        <img 
          className="w-full md:w-1/2 h-64 object-cover rounded-lg" 
          src="https://i.ibb.co/qYgNvybR/banner-1-img.png" 
          alt="Banner" 
        />
        <img 
          className="w-full md:w-1/2 h-64 object-cover rounded-lg" 
          src={bannerImage} 
          alt="Banner" 
        />
      </div>
    </div>
  </div>
</div>

    );
};

export default Hero;
