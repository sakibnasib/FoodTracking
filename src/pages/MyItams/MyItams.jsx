import React, { use, useEffect, useState } from 'react';
import TableBody from './TableBody';
import { AuthContext } from '../../provider/AuthProvider';
import axios from '../../ApiHook/axiosInstance';
import Loading from '../shared/Loading';
const MyItams = () => {
  const {user}=use(AuthContext)
 const [loading,setLoading]=useState(true)
  const[mydata,setMydata]=useState([])
  useEffect(()=>{
    if (!user?.email || !user?.accessToken) return;
    axios.get(`/foods/user/${user?.email}`,{
       headers: {
          Authorization: `Bearer ${user?.accessToken}`
        }
    })
    .then(res=>{
      console.log(res.data)
      setMydata(res.data)
      setLoading(false)
    })
  },[user,setMydata])
    return (
       <>
       {
        loading ? <Loading></Loading>:<>
         <div>
            <div className="overflow-x-auto mt-5 mb-6">
  <table className="table">
    {/* head */}
    <thead>
      <tr>
        <th>Name</th>
        <th>category</th>
        <th>Quantity</th>
        <th>Button</th>
        <th>{mydata.length}</th>
      </tr>
    </thead>
    {
      mydata.map(data=><TableBody mydata={mydata} setMydata={setMydata}  key={data._id} data={data}></TableBody>)
    }
    
  </table>
</div>
        </div>
        </>
       }
       </>
    );
};

export default MyItams;