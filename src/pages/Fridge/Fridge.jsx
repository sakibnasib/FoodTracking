import React, { useEffect, useState } from 'react';
import axios from '../../ApiHook/axiosInstance';
import FoodsCard from './FoodsCard';
import Loading from '../shared/Loading';
const Fridge = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
 const [selectedCategory, setSelectedCategory] = useState('')
const [allFoods, setAllFoods] = useState([]);
  useEffect(()=>{
    const fechFoods=async()=>{
const res=await axios.get(`/foods?q=${searchTerm}`)
setAllFoods(res.data);
setFoods(res.data);
setLoading(false)
    }
    fechFoods()
  },[searchTerm])

 useEffect(() => {
    let filtered = allFoods;

    if (selectedCategory) {
      filtered = filtered.filter(food => food.category === selectedCategory);
    }

    setFoods(filtered);
  }, [allFoods, selectedCategory]);

   const handleCat = (event) => {
    const selectedValue = event.target.value;
    setSelectedCategory(selectedValue);
  };
    return (
        <div>
            {/* head */}
           <div className="flex justify-center items-center m-5 gap-15">
             <input type="text"
        placeholder="Search by title or category"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)} className="w-full py-3 pl-12 text-sm rounded-full sm:w-96 focus:outline-none bg-gray-100 text-gray-800 focus:bg-gray-50 border"  />
        <div className="">
          <select defaultValue=""
            onChange={handleCat} className="select select-success">
  <option disabled={true}>Select a category</option>
  <option value="Dairy">Dairy</option>
                                <option value="Meat">Meat</option>
                                <option value="Vegetables">Vegetables</option>
                                <option value="Snacks">Snacks</option>
                                <option value="Fruits">Fruits</option>
                                <option value="Grains">Grains</option>
</select>
        </div>
           </div>
            

           {/*  */}
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-5 mb-5">
            {loading ? <Loading></Loading>: <>
            {
            foods.map(food=><FoodsCard food={food}></FoodsCard>)
           }
            </>}
           </div>
        </div>
    );
};

export default Fridge;