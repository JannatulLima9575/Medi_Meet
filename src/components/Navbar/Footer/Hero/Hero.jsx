import React, { useState } from 'react';
import bannerImage from '../../../../assets/hero.png'

const Hero = ({handleSearch}) => {

    //search function
    const [searchText, setSearchText] = useState('')
    //    console.log(searchText)

    return (
<div className="flex justify-center items-center min-h-screen bg-gradient-to-b from-gray-100 to-white p-4 md:pt-0">
    <div className="w-full max-w-7xl rounded-2xl border border-white/100 bg-white/5 p-10">
<div className="text-center">
    <h1 className="md:text-xs lg:text-7xl text-gray-800 font-bold">
        Dependable Care, Backed by Trusted Professionals.
    </h1>
    <p className="py-6 text-gray-600">
        Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. 
        Whether it's a <br />routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.
    </p>

    <form 
    onSubmit={(e)=>{
        handleSearch(e, searchText)
        //reset input state
        setSearchText('')
    }}
    className="md:flex items-center justify-center gap-2"> 
        <input
            value={searchText}
            onChange={e=>setSearchText(e.target.value)}
            className="md:w-3/6 p-2 bg-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300 rounded"
            type="text"
            placeholder="Search any doctor..."
        />
        <div className="mt-2 md:mt-0">
            <button
            type='submit'
            className="btn btn-primary">Search Now</button>
        </div>
    </form>

    <div className="flex flex-col md:flex-row justify-center items-center gap-5 mt-10">
        <img 
            className="w-120 h-64 object-cover rounded-lg" 
            src="https://i.ibb.co/qYgNvybR/banner-1-img.png" 
            alt="Banner" 
        />
        <img 
            className="w-120 h-64 object-cover rounded-lg" 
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
