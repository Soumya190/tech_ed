import { Link } from "react-router-dom";
import { googleProvider,auth } from "../firebaseConfiguration/config";
import { signInWithPopup } from "firebase/auth";

const Login=()=>{

    const handleSignUp = async () => {
            await signInWithPopup(auth,googleProvider);
        }
    
    return(
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
                <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">

                    <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Create Account</h2>

                    <form className="space-y-4" onSubmit={(e)=>e.preventDefault()}>

                        <input
                            type="email"
                            placeholder="Email Address"
                            // onChange={(e)=>dispatch({type:"email",payload:e.target.value})}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                        />

                        <input
                            type="password"
                            placeholder="Password"
                            // onChange={(e)=>dispatch({type:"password",payload:e.target.value})}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                        />

                        <button
                            type="submit"
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-300 shadow-md"
                            // onClick={handleSignUp}
                        >
                            Login
                        </button>

                        <p className="text-center text-sm text-gray-500 mt-4">
                            Don't have an account? <Link to='/SignUp' className="text-blue-600 hover:underline">Sign up</Link>
                        </p>

                        <button
                            onClick={handleSignUp}
                            className="w-full flex items-center justify-center gap-3 bg-white border border-gray-300 text-gray-700 font-medium py-2 px-4 rounded-md shadow-sm hover:bg-gray-50 hover:shadow transition-all duration-200 cursor-pointer"
                        >
                            <img
                                src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                                alt="Google Logo"
                                className="w-5 h-5"
                            />
                            <span>Sign up with Google</span>
                        </button>
                    </form>

                </div>
            </div>
    )
}

export default Login;