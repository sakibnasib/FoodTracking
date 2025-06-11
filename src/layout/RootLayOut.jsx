import React from 'react';
import Navbar from '../pages/shared/Navbar';
import { Outlet } from 'react-router';

const RootLayOut = () => {
    return (
        <div className=''>
            <Navbar></Navbar>
            <Outlet></Outlet>
        </div>
    );
};

export default RootLayOut;