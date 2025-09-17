import React from "react";
import { NavLink } from "react-router";
import { Button } from "./ui/button";
import { IoMdArrowRoundForward } from "react-icons/io";

const Navbar = () => {
  return (
    <>
      <nav className="max-w-[1600px] mx-auto sm:px-4 md:px-5 px-12 py-5 ">
        <div className="grid grid-cols-3 justify-center items-center bg-white drop-shadow-sm p-5 rounded-2xl">
          {/* Brand logo goes here */}
          <div>
            <h1 className="font-bold text-2xl">
              <span className="text-primary">Fast</span>Drop
            </h1>
          </div>
          {/* all the nav links */}
          <div className="flex justify-center items-center navMenu">
            <NavLink>Service</NavLink>
            <NavLink>Coverage</NavLink>
            <NavLink>About Us</NavLink>
            <NavLink>Pricing</NavLink>
            <NavLink>Be a Rider</NavLink>
          </div>
          {/* login, signup and profile goes here */}
          <div className="text-right space-x-2">
            <Button
              className={
                "border-1 border-gray-500 text-gray-500 cursor-pointer"
              }
              variant="outline"
            >
              Signup
            </Button>
            <Button
              className={"border-1 border-primary cursor-pointer text-black"}
            >
              Be a Rider
            </Button>
            {/* arrow button */}
            <Button
              size={"icon"}
              className={
                "border-1 border-primary cursor-pointer rounded-full bg-black text-white hover:bg-black -rotate-45 hover:rotate-0"
              }
            >
              <IoMdArrowRoundForward />
            </Button>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
