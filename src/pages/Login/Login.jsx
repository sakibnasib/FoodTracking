
import { use } from 'react';
import { Link} from 'react-router';
import { useNavigate, useLocation } from 'react-router';
import Swal from 'sweetalert2';
import { AuthContext } from '../../provider/AuthProvider';

const Login = () => {
	const {signIn,goggle}=use(AuthContext)
 const location = useLocation();
 const navigate = useNavigate();
  console.log(location)
    const handleLogin=e=>{
 e.preventDefault();
 const email=e.target.email.value 
 const password=e.target.password.value

 signIn(email,password)
 .then((result)=>{
	const user = result.user;
	// Navigate(`${location.state ? location.state : "/"}`);
	 navigate(`${location.state ? location.state : "/"}`);
	Swal.fire({
  position: "top-center",
  icon: "success",
  title: "You are successfully Login",
  showConfirmButton: false,
  timer: 1500
});
 
 })
  .catch((error) => {
        const errorCode = error.code;
        Swal.fire({
		  title: "Error?",
		  text: errorCode ||String(error) ,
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
        <div className=" flex justify-center items-center  bg-gradient-to-br from-green-50 to-blue-50 ">
            <div className="w-full max-w-md p-8 space-y-3 rounded-xl bg-white mt-5 mb-5 ">
	<h1 className="text-2xl font-bold text-center">Login</h1>
	<form onSubmit={handleLogin} className="space-y-6">
		<div className="space-y-1 text-sm">
			<label htmlFor="username" className="block text-gray-600 font-semibold">Email</label>
			<input type="email" name="email"  placeholder="email" className="w-full px-4 py-3 rounded-md border-gray-300 bg-gray-50 text-gray-800 focus:border-violet-600" />
		</div>
		<div className="space-y-1 text-sm">
			<label htmlFor="password" className="block text-gray-600 font-semibold">Password</label>
			<input type="password" name="password" placeholder="Password" className="w-full px-4 py-3 rounded-md border-gray-300 bg-gray-50 text-gray-800 focus:border-violet-600" />
			<div className="flex justify-end text-xs text-gray-600">
				<a rel="noopener noreferrer" href="#">Forgot Password?</a>
			</div>
		</div>
		<button type='submit' className="block w-full btn bg-gradient-to-r from-green-500 to-green-600 text-white hover:from-green-600 hover:to-green-700 transform transition-all hover:scale-[1.02] focus:ring-2 focus:ring-green-500 focus:ring-offset-2">Login</button>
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
	<p className="text-xs text-center sm:px-6 text-gray-600">Don't have an account?
		<Link to='/register'  className="underline text-gray-800"> Register</Link>
	</p>
</div>
        </div>
    );
};

export default Login;