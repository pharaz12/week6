import React from "react";
import { FaFacebookF, FaYoutube, FaLinkedinIn } from "react-icons/fa";

function Section3() {
  return (
    <div className="bg-red-500 w-[215px] flex justify-between p-2 mt-2 m-auto text-white">
      
      <span className="cursor-pointer text-xl hover:text-blue-400">
        <FaFacebookF />
      </span>

      <span className="cursor-pointer text-xl hover:text-red-500">
        <FaYoutube />
      </span>

      <span className="cursor-pointer text-xl hover:text-blue-500">
        <FaLinkedinIn />
      </span>

    </div>
  );
}

export default Section3;
