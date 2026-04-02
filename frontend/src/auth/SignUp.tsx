import { signInWithPopup } from "firebase/auth";
import { useReducer, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { googleProvider,auth } from "../firebaseConfiguration/config";

const SignUp = () => {

    const navigate = useNavigate();

    const initialState = {
        firstname: "",
        lastname: "",
        email: "",
        password: "",
    }

    const reducer = ((state: any, action: any) => {
        switch (action.type) {
            case "firstname":
                const format = '/^[A-Za-z]+$/';
                if (!format && action.payload !== "") {
                    return state;
                }
                return {
                    ...state, firstname: [action.payload]
                }

            case "lastname":
                return {
                    ...state, lastname: [action.payload]
                }

            case "email":
                return {
                    ...state, email: [action.payload]
                }

            case "password":
                return {
                    ...state, password: [action.payload]
                }

            default:
                return state;
        }
    })



    const handleSubmit = () => {
        console.log(state);
        navigate('./Login')
    }

    const [state, dispatch] = useReducer(reducer, initialState);

    const handleSignUp = async () => {
        await signInWithPopup(auth,googleProvider);
    }

    return (
        <>
            <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
                <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">

                    <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Create Account</h2>

                    <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                        <div className="grid grid-cols-2 gap-4">
                            <input
                                type="text"
                                placeholder="Firstname"
                                onChange={(e) => dispatch({ type: "firstname", payload: e.target.value })}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                            />
                            <input
                                type="text"
                                onChange={(e) => dispatch({ type: "lastname", payload: e.target.value })}
                                placeholder="Lastname"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                            />
                        </div>

                        <input
                            type="email"
                            placeholder="Email Address"
                            onChange={(e) => dispatch({ type: "email", payload: e.target.value })}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                        />

                        <input
                            type="password"
                            placeholder="Password"
                            onChange={(e) => dispatch({ type: "password", payload: e.target.value })}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                        />

                        <button
                            type="submit"
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-300 shadow-md"
                            onClick={handleSubmit}
                        >
                            Sign up
                        </button>

                        <p className="text-center text-sm text-gray-500 mt-4">
                            Already have an account? <Link to="/Login" className="text-blue-600 hover:cursor-pointer hover:underline">Log in</Link>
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
        </>
    )
}

export default SignUp;