import React from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { logout } from "../app/features/authSlice";
import { useDispatch, useSelector } from "react-redux";

const Navbar = () => {


 const {user} = useSelector(state => state.auth)
 const dispatch = useDispatch()

  const navigate = useNavigate();

  const logoutUser = () => {
    navigate("/")
    dispatch(logout())


  };

  return (
    <div className="shadow bg-white">
    <nav className="flex items-center justify-between max-w-7xl mx-auto px-4 py-3.5 text-slate-800 transition-all">

        <Link to="/">
        <div className="h-[44px] flex items-center -ml-8 ">
            <img
            src="/Resumify (2).svg"
            alt="Resumify"
            className="h-20 w-auto scale-[3] origin-left"
           />
          </div>
        </Link>

        <div className="flex items-center gap-4 text-sm">
          <p className="max-sm:hidden">Hi, {user?.name}</p>

          <button
            onClick={logoutUser}
            className="bg-white hover:bg-slate-50 border border-gray-300 px-7 py-1.5 rounded-full active:scale-95 transition-all"
          >
            Log out
          </button>
        </div>

      </nav>
    </div>
  );
};

export default Navbar;
