import React from 'react';

const Fridge = () => {
    return (
        <div>
            {/* head */}
           <div className="flex justify-between items-center px-10">
             <div className="flex ">
                <label className="input">
  <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <g
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeWidth="2.5"
      fill="none"
      stroke="currentColor"
    >
      <circle cx="11" cy="11" r="8"></circle>
      <path d="m21 21-4.3-4.3"></path>
    </g>
  </svg>
  <input type="search" required name='title' placeholder="Search" />
</label>
 <input className='btn' type="submit" value="submit" />
            </div>
            {/* menu */}
            <div className="dropdown dropdown-center">
  <div tabIndex={0} role="button" className="btn m-1">Click  ⬇️</div>
  <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-1 w-40 p-2 shadow-sm">
    <li><a>Item 1</a></li>
    <li><a>Item 2</a></li>
  </ul>
</div>
           </div>
        </div>
    );
};

export default Fridge;