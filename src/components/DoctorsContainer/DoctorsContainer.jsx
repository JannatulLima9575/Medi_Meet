import React, { useEffect, useState } from 'react';
import DoctorCard from '../DoctorCard/DoctorCard';

const DoctorsContainer = ({doctors}) => {

  const [displayDoctors, setDisplayDoctors] = useState([])

    // console.log(doctors)
    //function button

    const [showAll,setShowAll]=useState(false)

    useEffect(()=>{

        if(showAll){
            setDisplayDoctors(doctors)
        }
        else{
            setDisplayDoctors(doctors.slice(0, 6))
        }

    },[doctors, showAll])
    return (
        <div>
           <div className='py-12'>

            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8'>

         {
            displayDoctors.map(doctor=> <DoctorCard
            key={doctor.id}
            doctor={doctor}
            ></DoctorCard>)
         }
            </div>
            <button
             onClick={()=>{
                setShowAll(prv => !prv)
                if(showAll) window.scrollTo(0, 400)
             }}
            
            className="btn btn-primary">{showAll?'Show Less':'Show All'}</button>
            </div> 
        </div>
    );
};

export default DoctorsContainer;