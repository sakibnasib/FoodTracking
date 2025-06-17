import React from 'react';
import Navbar from '../pages/shared/Navbar';
import { Outlet, useNavigation } from 'react-router';
import Footer from '../pages/shared/Footer';
import Loading from '../pages/shared/Loading';

const RootLayOut = () => {
    const {state}=useNavigation();
    return (
        <div className=''>
            <Navbar></Navbar>
              {state === "loading" ? <Loading></Loading>:<Outlet></Outlet>}
            <Footer></Footer>
        </div>
    );
};

export default RootLayOut;