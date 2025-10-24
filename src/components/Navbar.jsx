import React from "react";
import {NavbarData} from "../data/MockData";
import { MdMenu } from "react-icons/md";
import { FaApple, FaRegUser } from "react-icons/fa";

const Navbar = () => {
  return <nav className="text-white py-5">
    <div className="container flex justify-between items-center">
      {/* logo section */}
      <div className="flex items-center gap-2 text-3xl font-semibold">
        <FaApple></FaApple>
        Airpods Max
      </div>
      {/* Menu section */}
      <div className="hidden md:block">
        <ul className="flex items-center gap-4">{NavbarData.map((item) =>{
          return(
          <li key={item.id}>
            <a href={item.link}className="inline-block text-base py-2 px-3 uppercase">{item.title}</a>
          </li>
          )
        }) }
        <button className="text-xl ps-14">
          <FaRegUser ></FaRegUser>
        </button>
        </ul>
      </div>
      {/*Hamburger icon*/}
      <div className="md:hidden">
        <MdMenu className="text-4xl"></MdMenu>
      </div>
    </div>
  </nav>
};

export default Navbar;
