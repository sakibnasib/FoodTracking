import React from 'react';

const VideoPlayer = () => {
  return (
    <div>
      <h2 className='text-center text-[2rem] font-bold'>Abot Safe Food</h2>
      <iframe width="400" height="315" src="https://www.youtube.com/embed/Misq7MUutho?si=Sg0gdpe8jCXQYotp" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    </div>
  );
};

export default VideoPlayer;
