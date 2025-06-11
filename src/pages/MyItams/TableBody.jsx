import React, { useState } from 'react';
import EditFoodModal from './EditeModal';

const TableBody = () => {
     const [selectedFoodItem, setSelectedFoodItem] = useState(null);
       const [isModalOpen, setIsModalOpen] = useState(false);
    const mockFoodItem = {
  foodImage: "https://img.daisyui.com/images/profile/demo/2@94.webp",
  foodTitle: "Test Banana",
  category: "Fruits",
  quantity: 5,
  expiryDate: "2025-12-31",
  description: "Yellow ripe bananas.",
  addedDate: "2025-06-01",
  userEmail: "test@example.com"
};
   
    return (
       <>
            <tbody>
      <tr>
        <td>
          <div className="flex items-center gap-3">
            <div className="avatar">
              <div className="mask mask-squircle h-12 w-12">
                <img
                  src="https://img.daisyui.com/images/profile/demo/2@94.webp"
                  alt="Avatar Tailwind CSS Component" />
              </div>
            </div>
            <div>
              <div className="font-bold">Hart Hagerty</div>
              <div className="text-sm opacity-50">United States</div>
            </div>
          </div>
        </td>
        <td>
          Zemlak, Daniel and Leannon
          <br />
          <span className="badge badge-ghost badge-sm">Desktop Support Technician</span>
        </td>
        <td>Purple</td>
        <th>
          <button   onClick={() => {
    setSelectedFoodItem(mockFoodItem);
    setIsModalOpen(true);
  }}
          className="btn btn-ghost btn-xs">Edite</button>
        </th>
        <th>
            <button className="btn btn-ghost btn-xs">Delete</button>
        </th>
      </tr>
    </tbody>
    <EditFoodModal
     isOpen={isModalOpen}
     foodItem={selectedFoodItem}
                onClose={() => setIsModalOpen(false)}
    >

    </EditFoodModal>
      </> 
    );
};

export default TableBody;