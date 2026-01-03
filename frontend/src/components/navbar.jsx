import React, { useState } from "react";
import { assets } from "../assets/assets";
import { Link, NavLink } from "react-router-dom";

const navbar = () => {
   const [visible,setvisible] = useState(false);
  return (
    <div className="flex items-center justify-between py-5 font-medium ">
      <img src={assets.logo} className="w-36" alt="" />
      <ul className="hidden sm:flex gap-5 text-sm text-gray-700">
        <NavLink to="/" className="flex flex-col items-center gap-1">
          <p>HOME</p>
          <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
        </NavLink>
        <NavLink to="/collection" className="flex flex-col items-center gap-1 ">
          <p>COLLECTION</p>
          <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
        </NavLink>
        <NavLink to="/about" className="flex flex-col items-center gap-1">
          <p>ABOUT</p>
          <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
        </NavLink>
        <NavLink to="/contact" className="flex flex-col items-center gap-1">
          <p>CONTACT</p>  
          <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
        </NavLink>
      </ul>
      <div className="flex items-center gap-6">
        <img src={assets.search_icon} className="w-5 cursor-pointer" alt="" />
        <div className="relative group">
          <img
            src={assets.profile_icon}
            className="w-5 cursor-pointer"
            alt="profile"
          />

          <div
            className="absolute right-0 pt-4 opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 ease-out
                  pointer-events-none group-hover:pointer-events-auto  " >
            <div className="flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100 text-gray-500 rounded-lg shadow-lg">
              <p className="cursor-pointer hover:text-black hover:bg-slate-200 px-2 py-1 rounded">
                My Profile
              </p>
              <p className="cursor-pointer hover:text-black hover:bg-slate-200 px-2 py-1 rounded">
                Orders
              </p>
              <p className="cursor-pointer hover:text-black hover:bg-slate-200 px-2 py-1 rounded">
                Logout
              </p>
            </div>
          </div>
        </div>

        <Link to="/" className="relative">
          <img src={assets.cart_icon} className="w-5 min-w-5" alt="" />
          <p className="absolute -right-1 -bottom-1 w-4 text-center leading-4 bg-black text-white aspect-square rounded-full text-[10px]"> 10</p>

        </Link>
        <img onClick={()=>setvisible(true)} src={assets.menu_icon} className="w-5 cursor-pointer sm:hidden" alt="" />
      </div>
      {/* Sidebar menu for small screen */}
      <div className={`absolute top-0 bottom-0 overflow-hidden bg-white transition-all ${visible ? 'w-full' : 'w-0'}`}>
           <div className="flex flex-col text-gray-600" >
               <div onClick={()=>setvisible(false)} className=" flex items-center gap-3 p-3 cursor-pointer">
                  <img className="h-4 rotate-180" src={assets.dropdown_icon} alt="" />
                  <p>Back</p>
               </div>
                <NavLink onClick={()=>setvisible(false)} className='py-2 pl-6 hover:shadow md ' to='/'>HOME</NavLink>
                  <NavLink onClick={()=>setvisible(false)} className='py-2 pl-6 hover:shadow md' to='/collection'>COLLECTION</NavLink>
                  <NavLink onClick={()=>setvisible(false)} className='py-2 pl-6 hover:shadow md ' to='/about'>ABOUT</NavLink>
                  <NavLink onClick={()=>setvisible(false)} className='py-2 pl-6 hover:shadow md ' to='/contact'>CONTACT</NavLink>
           </div>
         
      </div>
    </div>
  );
};

export default navbar;
