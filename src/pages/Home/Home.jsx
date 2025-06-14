import React from 'react';
import NearlyExpiryCard from './NearlyExpiryCard';
import { useLoaderData } from 'react-router';
import Expiry from './Expiry';
import CounDown from './CounDown';
import Faqs from './Faqs';
const Home = () => {
const{ data}=useLoaderData();
console.log(data)
    return (
        <div>
          {/* ne */}
           <div className="">
             <h1 className='text-[3rem] font-bold text-center '>NearlyExpiryFoods</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
                {
                    data.map(food=><NearlyExpiryCard key={food._id} food={food} ></NearlyExpiryCard>)
                }
            </div>
           </div>
           {/* ecc */}
           <Expiry></Expiry>
           <Faqs></Faqs>
           <CounDown data={data}></CounDown>
        </div>
    );
};

export default Home;