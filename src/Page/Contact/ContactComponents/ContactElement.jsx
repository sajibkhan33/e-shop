import React from "react";
import SectionHeading from "../../../Components/SharedComponents/SectionHeading";
import { FaPhone } from "react-icons/fa";
import { MdOutlineMail } from "react-icons/md";
import { CiLocationOn } from "react-icons/ci";

const ContactElement = () => {
  return (
    <div className="my-24 container mx-auto px-24">
      <div className="flex justify-center text-center mb-4">
        <SectionHeading
          heading={"Get in "}
          colorHeading={"Touch"}
          description={
            "Please select a topic below related to you inquiry. If you don't fint what you need, fill out our contact form."
          }
        />
      </div>
      <div className="flex justify-center gap-8">
        <div className="border border-gray-200 w-96 px-12 py-5 rounded-md">
          <div className="flex flex-col items-center justify-center">
            <div className="text-3xl border border-gray-200 my-3  p-4 rounded-md">
              <FaPhone />
            </div>
            <p className="text-xl font-semibold text-gray-700">
              Contact With Phone
            </p>
            <h3>Phone: (+91)-9876XXXXX</h3>
            <h3>Phone: (+91)-9845XXXXX</h3>
          </div>
        </div>
        <div className="border border-gray-200 w-96 px-12 py-5 rounded-md">
          <div className="flex flex-col items-center justify-center">
            <div className="text-3xl border border-gray-200 my-3 p-4 rounded-md">
              <MdOutlineMail />
            </div>
            <p className="text-xl font-semibold text-gray-700">
              Mail & Website
            </p>
            <h3>Phone: (+91)-9876XXXXX</h3>
            <h3>Phone: (+91)-9845XXXXX</h3>
          </div>
        </div>
        <div className="border border-gray-200 w-96 px-12 py-5 rounded-md">
          <div className="flex flex-col items-center justify-center">
            <div className="text-3xl border border-gray-200 my-3 p-4 rounded-md">
              <CiLocationOn />
            </div>
            <p className="text-xl font-semibold text-gray-700">Address</p>
            <h3 className="text-center">
              Ruami Mello Moraes Filho, 987 - Salvador - MA, 40352, Brazil.
            </h3>
          </div>
        </div>
      </div>

      <div className="flex justify-center items-center gap-12 my-12">
        <div className="my-12">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.4851008788532!2d90.42419807439214!3d23.76573408818938!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c754583dd209%3A0xdd0c5fcc7d2d3836!2sBdcalling%20IT%20Ltd.%20-%20Corporate%20Office!5e0!3m2!1sen!2sbd!4v1764095126759!5m2!1sen!2sbd"
            width="600"
            height="400"
            style={{ border: 0 }}
            allowfullscreen=""
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            className="rounded-md"
          ></iframe>
        </div>
        <div>
          <div className="flex flex-col gap-4 items-start">
            <input
              className="w-80 py-2 border border-gray-200 rounded-md pl-3"
              type="text"
              placeholder="Full Name"
            />
            <input
              className="w-80 py-2 border border-gray-200 rounded-md pl-3"
              type="email"
              placeholder="Email"
            />
            <input
              className="w-80 py-2 border border-gray-200 rounded-md pl-3"
              type="text"
              placeholder="Phone"
            />
            <input
              className="w-80 py-12 border border-gray-200 rounded-md pl-3"
              type="text"
              placeholder="Message"
            />
            <button className="btn bgp text-gray-100">Submit</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactElement;
