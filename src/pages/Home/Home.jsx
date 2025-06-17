import React from 'react';
import NearlyExpiryCard from './NearlyExpiryCard';
import { useLoaderData } from 'react-router';
import Expiry from './Expiry';
import CounDown from './CounDown';
import Faqs from './Faqs';
import Carousel from './Carousel';
import PreservationTips from './PreservationTips';
import VideoPlayer from './VideoPlayer';
const Home = () => {
const data=useLoaderData();
 console.log({data})
    return (
        <div>
          {/* ne */}
           <div className="">
            <Carousel></Carousel>
             <h1 className='text-[2.5rem] font-bold text-center mt-5 '>NearlyExpiryFoods</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6 ">
                {
                    data.map(food=><NearlyExpiryCard key={food._id} food={food} ></NearlyExpiryCard>)
                }
            </div>
           </div>
           {/* ecc */}
           <Expiry></Expiry>
           <Faqs></Faqs>
           <PreservationTips></PreservationTips>
          <div className="flex justify-center items-center mt-10 mb-5">
             <VideoPlayer></VideoPlayer>
          </div>
          <div className="flex justify-center items-center gap-10 bg-green-50 ">

             <CounDown data={data}></CounDown>
          </div>
        </div>
    );
};

export default Home;