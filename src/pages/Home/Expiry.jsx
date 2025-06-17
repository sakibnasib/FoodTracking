import React, { use, useEffect, useState } from 'react';
// import axios from '../../ApiHook/axiosInstance';
import Loading from '../shared/Loading';
import ExpiryFoodsCard from './ExpiryFoodsCard';
import { CountContext } from '../../provider/CountProvider';
import axios from 'axios';

const Expiry = () => {
    const [exData,setExdata]=useState([])
    const {setCount}=use(CountContext)
    const [loading,setLoading]=useState(true)
    useEffect(()=>{
   axios('https://safe-bite-server.vercel.app/foods/expired-foods')
        .then(res=>{
            setExdata(res.data)
            console.log(res.data)
            setCount(res.data)
            setLoading(false)
        })
    },[setCount])
    return (
        <div className='mt-6'>
            <h1 className='text-[3rem] font-bold text-center'>AllExpiryFoods</h1>
            {loading ? <Loading></Loading>:<>
             {
                <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-5">
                   { exData.map(food=><ExpiryFoodsCard key={food._id} food={food}></ExpiryFoodsCard>)}
                </div>
                </>
             }
            </>}
        </div>
    );
};

export default Expiry;