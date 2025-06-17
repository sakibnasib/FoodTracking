import React, { use } from 'react';
import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { useLoaderData } from 'react-router';
import { AuthContext } from '../../provider/AuthProvider';
import axios from '../../ApiHook/axiosInstance';
import Swal from 'sweetalert2';
const FoodDetails = () => {
    const{data}=useLoaderData();
    const {user}=use(AuthContext)
const [note, setNote] = useState('');
  const [notes, setNotes] = useState([]);
  console.log(note.text)
  const [timeRemaining, setTimeRemaining] = useState({
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
  expired: false
});


   useEffect(() => {
  const calculateTimeRemaining = () => {
    const now = new Date();
    const expiryDate = new Date(data.expiryDate);
    const diff = expiryDate.getTime() - now.getTime();

    if (diff <= 0) {
      setTimeRemaining({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
        expired: true
      });
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    setTimeRemaining({ days, hours, minutes, seconds, expired: false });
  };

  calculateTimeRemaining();
  const interval = setInterval(calculateTimeRemaining, 1000); // every second

  return () => clearInterval(interval);
}, [data.expiryDate]);


useEffect(() => {
  const fetchNotes = () => {
    axios(`/notes?foodId=${data._id}`)
      .then((res) => {
        setNotes(res.data);
      })
      .catch((err) => {
        console.error('Error loading notes:', err);
        Swal.fire({
          icon: 'error',
          title: 'Failed to load notes',
          text: 'Something went wrong while fetching the notes.',
        });
      });
  };

  fetchNotes(); 
}, [data._id]); 

  const handleAddNote =(e) => {
    e.preventDefault();
    if (!note.trim()) return;

    const newNote = {
      text: note,
      foodId:data._id,
      postedDate: new Date().toISOString(),
      userEmail: user.email
    };
 axios.post(`/notes?email=${user.email}`,newNote,{
        headers: {
          Authorization: `Bearer ${user?.accessToken}`
        }
      }).then((res) => {
    // const savedNote = res.data || newNote;
    // setNotes([...notes, savedNote]);
    // setNote(newNote);
    const savedNote = res.data || newNote;
  setNotes([...notes, savedNote]);
  setNote('');
    Swal.fire({
      icon: 'success',
      title: 'Note added!',
      text: 'Your note was successfully saved.',
      timer: 2000,
      showConfirmButton: false,
    });
  }).catch((error) => {
    console.error('Error adding note:', error);
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      text: 'Something went wrong while saving your note.',
    });
  });
    // Here you would typically save to your database
  
  };

  const isOwner = user?.email === data.userEmail;

    return (
         <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-lg mt-10 mb-5">
      {/* Food Image */}
      <div className="mb-6">
        <img 
          src={data.foodImage} 
          alt={data.title}
          className="w-full h-64 object-cover rounded-lg shadow-md"
        />
      </div>

      {/* Food Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="space-y-4">
          <h1 className="text-3xl font-bold text-gray-800">{data.foodTitle}</h1>
          <div className="flex items-center space-x-2">
            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
              {data.category}
            </span>
            <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
              {data.quantity}
            </span>
          </div>
          <p className="text-gray-600">{data.description}</p>
        </div>

        <div className="space-y-4">
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Expires</h3>
          {timeRemaining.expired ? (
  <p className="text-lg font-medium text-red-600">Expired</p>
) : (
  <div className="flex space-x-4 text-2xl font-mono">
    <div>{timeRemaining.days}d</div>
    <div>{timeRemaining.hours}h</div>
    <div>{timeRemaining.minutes}m</div>
    <div>{timeRemaining.seconds}s</div>
  </div>
)}



            <p className="text-gray-600 mt-2">
              Expires on: {format(new Date(data.expiryDate), 'PPP')}
            </p>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-gray-600">
              Added on: {format(new Date(data.addedDate), 'PPP')}
            </p>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-gray-600">
             OwenerEmail : {data.userEmail} 
            </p>
          </div>
        </div>
      </div>

      {/* Notes Section */}
      <div className="mt-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Notes</h2>
        
        {/* Add Note Form */}
        <form onSubmit={handleAddNote} className="mb-6">
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Add a note..."
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            rows="3"
          />
          <button
            type="submit"
            disabled={!isOwner}
            className={`mt-2 px-4 py-2 rounded-lg text-white font-medium ${
              isOwner 
                ? 'bg-blue-600 hover:bg-blue-700' 
                : 'bg-gray-400 cursor-not-allowed'
            }`}
          >
            Add Note
          </button>
          {!isOwner && (
            <p className="text-sm text-red-600 mt-2">
              Only the owner can add notes to this item
            </p>
          )}
        </form>

        {/* Notes List */}
        <div className="space-y-4">
          {notes.map((note, index) => (
            <div key={index} className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-800">{note.text}</p>
              
              <div className="mt-2 text-sm text-gray-500">
                <p>Posted by: {note.userEmail}</p>
                <p>Posted on: {note.postedDate}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
    );
};

export default FoodDetails;