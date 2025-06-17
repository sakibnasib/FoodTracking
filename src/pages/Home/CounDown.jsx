import React, { use } from 'react';
import { CountContext } from '../../provider/CountProvider';
import CountUp from 'react-countup';
const CounDown = ({data}) => {
    const{count}=use(CountContext)
    return (
        <div class="px-4 py-16 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-20">
          <h1 className='text-[3rem] font-bold text-center'>Count</h1>
      <div class="grid row-gap-8 sm:grid-cols-2 gap-10">
        <div class="text-center">
          <h6 class="text-5xl font-bold text-deep-purple-accent-400"><CountUp duration={6} end={data.length} /> </h6>
          <p class="font-bold">NearlyExpiry</p>
        </div>
        <div class="text-center">
          <h6 class="text-5xl font-bold text-deep-purple-accent-400"><CountUp duration={6} end={count.length} /> </h6>
          <p class="font-bold">ExpiryFoods</p>
        </div>
      </div>
    </div>
    );
};

export default CounDown;