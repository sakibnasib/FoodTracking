import React from 'react';
import TableBody from './TableBody';

const MyItams = () => {
    return (
        <div>
            <div className="overflow-x-auto">
  <table className="table">
    {/* head */}
    <thead>
      <tr>
        <th>Name</th>
        <th>Job</th>
        <th>Favorite Color</th>
        <th>Button</th>
      </tr>
    </thead>
    <TableBody></TableBody>
  </table>
</div>
        </div>
    );
};

export default MyItams;