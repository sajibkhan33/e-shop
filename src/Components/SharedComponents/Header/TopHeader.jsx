import React from "react";
import { BsWhatsapp } from "react-icons/bs";
import { MdOutlinePhoneInTalk } from "react-icons/md";

const TopHeader = () => {
  return (
    <div className="bg-[#F8F8FB] py-2 ">
      <div className="flex justify-between items-center container mx-auto px-24">
        <div className="flex items-center gap-12 ct">
          <div className="flex items-center gap-2">
            <MdOutlinePhoneInTalk />
            <p className="text-[12px] ct">017*0295393</p>
          </div>
          <div className="flex items-center gap-2">
            <BsWhatsapp />
            <p className="text-[12px] ct">016*0295393</p>
          </div>
        </div>

        <div>
          <p className="text-[12px] ct">
            World's Fastest Online Shopping Destination
          </p>
        </div>

        <div className="flex items-center text-[12px] ct gap-5">
          <p>Help?</p>
          <p>Trac Order?</p>
          <p>English</p>
          <p>Contact Us</p>
        </div>
      </div>
    </div>
  );
};

export default TopHeader;
