import React from 'react';
import { PacmanLoader } from 'react-spinners';
const Loading = () => {
    return (
           <div className="min-h-screen flex justify-center items-center">
      {/* <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-violet-600"></div> */}
     
      <PacmanLoader color="violet"  size={70}/>
    </div>
    );
};

export default Loading;