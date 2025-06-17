
import { Link, useNavigate } from 'react-router';
import Swal from 'sweetalert2';

import { use } from 'react';
import { AuthContext } from '../../provider/AuthProvider';

const Register = () => {
	const {createUser, setUser, updateUser,goggle}=use(AuthContext);
	const navigate = useNavigate();
	
    const handleRegister=e=>{
        e.preventDefault();
        const form=e.target 
        const name=form.name.value 
        const photo=form.photo.value 
        const email=form.email.value 
        const password=form.password.value ;
		const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;

if (!passwordPattern.test(password)) {
  Swal.fire({
    icon: "error",
    title: "Weak Password",
    html: `
      <ul style="text-align: left;">
        <li>❌ Must have an <strong>uppercase</strong> letter</li>
        <li>❌ Must have a <strong>lowercase</strong> letter</li>
        <li>❌ Must be at least <strong>6 characters</strong> long</li>
      </ul>
    `,
    timer: 3000,
  });
  return;
}
		 
      // firebase 
	  createUser(email,password)
	  .then((result)=>{
		const user=result.user ;
		 updateUser({ displayName: name, photoURL: photo })
		  .then(() => {
			navigate('/')
            setUser({ ...user, displayName: name, photoURL: photo });
			Swal.fire({
  position: "top-center",
  icon: "success",
  title: "You are successfully Register",
  showConfirmButton: false,
  timer: 1500
});
            // navigate("/");
          }).catch((error) => {
            console.log(error);
            setUser(user);
          });
	  })
	    .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
		Swal.fire({
  title: "Error?",
  text: errorCode || errorMessage || String(error) ,
  icon: "question"
});
       
      });
    };
	const handleGoggle=()=>{
		goggle()
		.then(()=>{
    navigate(`${location.state ? location.state : "/"}`);
	Swal.fire({
	  position: "top-center",
	  icon: "success",
	  title: "You are successfully Login",
	  showConfirmButton: false,
	  timer: 1500
	});
  }).catch(error=>{
      console.log(error)
  })
	}
    return (
        <div className=" flex justify-center bg-gradient-to-br from-green-50 to-blue-50   items-center ">
            <div className="w-full max-w-md mt-5 p-8 space-y-3 rounded-2xl shadow-xl bg-white mb-5">
	<h1 className="text-2xl font-bold text-center">Register</h1>
	<form onSubmit={handleRegister} className="space-y-6">
        {/* name */}
<div className="space-y-1 text-sm">
			<label htmlFor="password" className="block text-gray-600 font-semibold">Name</label>
			<input type="text" name="name" placeholder="name"  className="input input-bordered w-full focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all" />
		</div>
{/* phot */}
<div className="space-y-1 text-sm">
			<label htmlFor="password" className="block text-gray-600 font-semibold">Photo_Url</label>
			<input type="text" name="photo" placeholder="Photo_Url"  className="input input-bordered w-full focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all" />
		</div>
		<div className="space-y-1 text-sm">
			<label htmlFor="username" className="block text-gray-600 font-semibold">Email</label>
			<input type="email" name="email"  placeholder="email"  className="input input-bordered w-full focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all" />
		</div>
		<div className="space-y-1 text-sm">
			<label htmlFor="password" className="block text-gray-600 font-semibold">Password</label>
			<input type="password" name="password" placeholder="Password"  className="input input-bordered w-full focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all" />
		</div>
		<button type='submit' className="block btn w-full bg-gradient-to-r from-green-500 to-green-600 text-white hover:from-green-600 hover:to-green-700 transform transition-all hover:scale-[1.02] focus:ring-2 focus:ring-green-500 focus:ring-offset-2">Register</button>
	</form>
	<div className="flex items-center pt-4 space-x-1">
		<div className="flex-1 h-px sm:w-16 bg-gray-300"></div>
		<p className="px-3 text-sm text-gray-600">Login with social accounts</p>
		<div className="flex-1 h-px sm:w-16 bg-gray-300"></div>
	</div>
	<div className="flex justify-center space-x-4">
		
		<button onClick={handleGoggle} className="btn bg-white text-black border-[#e5e5e5]">
  <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
  Login with Google
</button>
	</div>
	<p className="text-xs text-center sm:px-6 text-gray-600">If you Allready  have an account?
		<Link to='/login'  className="underline text-gray-800">Login</Link>
	</p>
</div>
        </div>
    );
};

export default Register;