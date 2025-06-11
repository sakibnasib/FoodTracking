import React from 'react';
import NearlyExpiryCard from './NearlyExpiryCard';

const Home = () => {
    return (
        <div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <NearlyExpiryCard></NearlyExpiryCard>
            </div>
        </div>
    );
};

export default Home;