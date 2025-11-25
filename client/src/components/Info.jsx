import { motion } from "motion/react";
import { ArrowRight, ChevronRightIcon } from "lucide-react";
import { Link } from "react-router-dom";

const Info = ({ details, toggleForm }) => {
  return (
    <div className="w-full h-full flex flex-col gap-3 items-center  justify-center  lg:items-start relative">
      <p className="text-center lg:text-start font-alexbrush text-2xl font-semibold">
        {details.name}
      </p>
      <p className="text-center lg:text-start font-pfs">
        {details.description}
      </p>
      <button
        onClick={() => toggleForm(true)}
        className="bg-black text-white px-3 py-1.5 rounded-lg capitalize font-pfs font-semibold flex gap-1 hover:cursor-pointer hover:shadow-[2px_2px_15px_.05px_rgba(0,0,0,.5)]"
      >
        book ride
        <ChevronRightIcon />
      </button>
    </div>
  );
};

export default Info;
