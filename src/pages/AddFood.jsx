import React, { use } from 'react';
import axios from '../ApiHook/axiosInstance';
import { FaCamera, FaCalendarAlt, FaListAlt, FaBox, FaWeightHanging, FaInfoCircle } from 'react-icons/fa';
import { AuthContext } from '../provider/AuthProvider';
import { FcVoicemail } from "react-icons/fc";
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router';

const AddFood = () => {
    const {user}=use(AuthContext);
    const navigate =useNavigate()
    const handleSubmit=(e)=>{
          e.preventDefault();
         const form = e.target;
        const formData = new FormData(form);
     const foodData = {
            foodImage: formData.get('foodImage'),
            foodTitle: formData.get('foodTitle'),
            category: formData.get('category'),
            quantity: formData.get('quantity'),
            expiryDate: formData.get('expiryDate'),
            description: formData.get('description'),
            addedDate: new Date().toISOString().split('T')[0],        
          userEmail:formData.get('userEmail'),
        };
        console.log(foodData)
 axios.post(`/foods?email=${user.email}`,foodData,{
        headers: {
          Authorization: `Bearer ${user?.accessToken}`
        }
      })
      .then(res=>{
         if (res.data.insertedId){
            Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Your Food data has been saved",
          showConfirmButton: false,
          timer: 1500
        });
        navigate('/myitams')
        form.reset();
         }
      })
    }
    return (
        
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto">
                <div className="bg-white rounded-2xl shadow-xl p-8 transform transition-all hover:scale-[1.01]">
                    <h2 className="text-4xl font-bold text-center mb-2 text-gray-800">Add New Food Item</h2>
                    <p className="text-center text-gray-600 mb-8">Fill in the details to add a new item to your inventory</p>
                    
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Food Image */}
                        <div className="space-y-2 group">
                            <label className="block text-sm font-medium text-gray-700 flex items-center gap-2">
                                <FaCamera className="text-green-600" />
                                Food Image
                            </label>
                           <input
                                type="text"
                                name="foodImage"
                                className="input input-bordered w-full focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                                required
                                placeholder="foodImage"
                            />
                        </div>

                        {/* Food Title */}
                        <div className="space-y-2 group">
                            <label className="block text-sm font-medium text-gray-700 flex items-center gap-2">
                                <FaListAlt className="text-green-600" />
                                Food Title
                            </label>
                            <input
                                type="text"
                                name="foodTitle"
                                className="input input-bordered w-full focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                                required
                                placeholder="Enter food title"
                            />
                        </div>

                        {/* Category */}
                        <div className="space-y-2 group">
                            <label className="block text-sm font-medium text-gray-700 flex items-center gap-2">
                                <FaBox className="text-green-600" />
                                Category
                            </label>
                            <select
                                name="category"
                                className="select select-bordered w-full focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                                required
                            >
                                <option value="">Select a category</option>
                                <option value="Dairy">Dairy</option>
                                <option value="Meat">Meat</option>
                                <option value="Vegetables">Vegetables</option>
                                <option value="Snacks">Snacks</option>
                                <option value="Fruits">Fruits</option>
                                <option value="Grains">Grains</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        {/* Quantity */}
                        <div className="space-y-2 group">
                            <label className="block text-sm font-medium text-gray-700 flex items-center gap-2">
                                <FaWeightHanging className="text-green-600" />
                                Quantity
                            </label>
                            <input
                                type="number"
                                name="quantity"
                                className="input input-bordered w-full focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                                required
                                min="1"
                                placeholder="Enter quantity"
                            />
                        </div>

                        {/* Expiry Date */}
                        <div className="space-y-2 group">
                            <label className="block text-sm font-medium text-gray-700 flex items-center gap-2">
                                <FaCalendarAlt className="text-green-600" />
                                Expiry Date
                            </label>
                            <input
                                type="date"
                                name="expiryDate"
                                className="input input-bordered w-full focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                                required
                            />
                        </div>

                        {/* Description */}
                        <div className="space-y-2 group">
                            <label className="block text-sm font-medium text-gray-700 flex items-center gap-2">
                                <FaInfoCircle className="text-green-600" />
                                Description
                            </label>
                            <textarea
                                name="description"
                                className="textarea textarea-bordered w-full h-24 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                                required
                                placeholder="Enter food description"
                            />
                        </div>
{/* user Email */}
<div className="space-y-2 group">
                            <label className="block text-sm font-medium text-gray-700 flex items-center gap-2">
                                <FcVoicemail />
                               User Email
                            </label>
                            <input
                                type="text"
                                name="userEmail"
                                defaultValue={user?.email}
                                className="input input-bordered w-full bg-gray-50 cursor-not-allowed"
                                readOnly
                            />
                        </div>
                        {/* Added Date (Read-only) */}
                        <div className="space-y-2 group">
                            <label className="block text-sm font-medium text-gray-700 flex items-center gap-2">
                                <FaCalendarAlt className="text-green-600" />
                                Added Date
                            </label>
                            <input
                                type="date"
                                name="addedDate"
                                defaultValue={new Date().toISOString().split('T')[0]}
                                className="input input-bordered w-full bg-gray-50 cursor-not-allowed"
                                readOnly
                            />
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="btn w-full bg-gradient-to-r from-green-500 to-green-600 text-white hover:from-green-600 hover:to-green-700 transform transition-all hover:scale-[1.02] focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                        >
                            Add Food Item
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AddFood;