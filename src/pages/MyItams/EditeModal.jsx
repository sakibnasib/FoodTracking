import React, { use } from 'react';
import { FaCamera, FaCalendarAlt, FaListAlt, FaBox, FaWeightHanging, FaInfoCircle } from 'react-icons/fa';
import { AuthContext } from '../../provider/AuthProvider';
import { FcVoicemail } from "react-icons/fc";
import axios from '../../ApiHook/axiosInstance';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router';
const EditFoodModal = ({ isOpen, onClose, foodItem, }) => {
     const navigate =useNavigate();
    if (!isOpen) return null;
const {user}=use(AuthContext)

    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        
        const updatedFoodData = {
            foodImage: formData.get('foodImage'),
            foodTitle: formData.get('foodTitle'),
            category: formData.get('category'),
            quantity: formData.get('quantity'),
            expiryDate: formData.get('expiryDate'),
            description: formData.get('description'),
            addedDate: formData.get('addedDate'),
            userEmail: formData.get('userEmail'),
        };

        axios.put(`/food/${foodItem._id}?email=${user?.email}`,updatedFoodData,{
        headers: {
          Authorization: `Bearer ${user?.accessToken}`
        }
      })
      .then(res=>{
        if(res.data.modifiedCount){
             Swal.fire({
                       position: "top-center",
                       icon: "success",
                       title: "Your Food data has been successfully update",
                       showConfirmButton: false,
                       timer: 1500,
                     }); 
                     navigate('/myitams')
        }
      })

       console.log(updatedFoodData)
    };

    return (
        <div className="fixed inset-0  flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl shadow-xl p-8 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-3xl font-bold text-gray-800">Edit Food Item</h2>
                    <button
                        onClick={onClose}
                        className="text-gray-500 hover:text-gray-700 text-2xl"
                    >
                        ×
                    </button>
                </div>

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
                            defaultValue={foodItem.foodImage}
                            className="input input-bordered w-full focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                            required
                            placeholder="Food Image"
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
                            defaultValue={foodItem.foodTitle}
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
                            defaultValue={foodItem.category}
                            className="select select-bordered w-full focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                            required
                        >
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
                            defaultValue={foodItem.quantity}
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
                            defaultValue={foodItem.expiryDate}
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
                            defaultValue={foodItem.description}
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
                            value={foodItem.addedDate}
                            className="input input-bordered w-full bg-gray-50 cursor-not-allowed"
                            readOnly
                        />
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="btn flex-1 bg-gray-200 text-gray-800 hover:bg-gray-300"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="btn flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white hover:from-green-600 hover:to-green-700"
                        >
                            Update Food Item
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditFoodModal;