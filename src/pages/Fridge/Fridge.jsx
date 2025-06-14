import React, { useEffect, useState } from 'react';
import axios from '../../ApiHook/axiosInstance';
import FoodsCard from './FoodsCard';
import Loading from '../shared/Loading';
const Fridge = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
console.log(foods)
  useEffect(()=>{
    const fechFoods=async()=>{
const res=await axios.get(`/foods?q=${searchTerm}`)
setFoods(res.data)
setLoading(false)
    }
    fechFoods()
  },[searchTerm])
    return (
        <div>
            {/* head */}
           <div className="flex justify-center items-center m-5">
             <input type="text"
        placeholder="Search by title or category"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)} className="w-full py-3 pl-12 text-sm rounded-full sm:w-96 focus:outline-none bg-gray-100 text-gray-800 focus:bg-gray-50 border"  />
           </div>
            

           {/*  */}
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-5">
            {loading ? <Loading></Loading>: <>
            {
            foods.map(food=><FoodsCard food={food}></FoodsCard>)
           }
            </>}
           </div>
           <p>{foods.length}</p>
        </div>
    );
};

export default Fridge;