import React from 'react';
import { Link, NavLink } from 'react-router';

const Navbar = () => {
    return (
       <div className="navbar bg-primary-content shadow-sm px-5">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <li><NavLink>
            Home
            </NavLink></li>
        <li><NavLink to='/fridge'>
            Fridge
            </NavLink></li>
        <li><NavLink to='/addfood'>
            Add Food
            </NavLink></li>
            <li><NavLink to='/myitams'>
            My Items
            </NavLink></li>
      </ul>
    </div>
    <a className="btn btn-ghost text-xl">SafeBite</a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
       <li><NavLink>
            Home
            </NavLink></li>
        <li><NavLink to='/fridge'>
            Fridge
            </NavLink></li>
        <li><NavLink to='/addfood'>
            Add Food
            </NavLink></li>
            <li><NavLink to='/myitams'>
            My Items
            </NavLink></li>
    </ul>
  </div>
  <div className="navbar-end">
   <div className="">
   <button className='btn btn-outline btn-info ml-3'> <Link to="/login">Login</Link></button>
   <button className='btn btn-outline btn-info'><Link to="/register">Register</Link></button>
   </div>
  </div>
</div>
    );
};

export default Navbar;