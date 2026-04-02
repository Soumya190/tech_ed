import { Link } from "react-router-dom";

const Navbar = () => {

    return (
        <>
            <div className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
               
                <div className="text-white text-2xl font-bold italic">
                    Bakery<span className="text-sky-500">Soft</span>
                </div>

                
                <div className="flex gap-8 items-center">
                    <Link
                        to='/'
                        className="text-black font-medium hover:text-sky-100 transition-colors"
                    >
                        Home
                    </Link>
                    <Link
                        to='/Course'
                        className="text-black font-medium hover:text-sky-100 transition-colors"
                    >
                        Course
                    </Link>
                    <Link
                        to='/Pricing'
                        className="text-black font-medium hover:text-sky-100 transition-colors"
                    >
                        Pricing
                    </Link>
                    <Link to="/Login">
                        <button className="px-5 py-2 text-black white rounded-md font-semibold hover:bg-sky-50 transition-all shadow-sm">
                            Login
                        </button>
                    </Link>
                    <Link to="/SignUp">
                        <button className="px-5 py-2 border-2 border-white bg-sky-500 text-white rounded-md font-semibold hover:bg-white hover:text-sky-500 transition-all">
                            Sign Up
                        </button>
                    </Link>
                </div>
            </div>
        </>
    )
}
export default Navbar;