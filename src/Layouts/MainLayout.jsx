import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../components/Navbar/Navbar';
import '../App.css'
import Footer from '../components/Navbar/Footer/Footer';
const MainLayout = () => {
    return (
        <div>
            <Navbar></Navbar>
               <div className=' min-h-[calc(100vh-116px)]'>
              <div className='max-w-screen-2xl mx-auto'>
              <Outlet></Outlet>
              </div>
               </div>
              <div className='mt-20'>
              <Footer></Footer>
              </div>
        </div>
    );
};

export default MainLayout;