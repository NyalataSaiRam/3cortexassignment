import React from "react";
import { useNavigate } from "react-router-dom";

const PageNotFound = () => {
  const navigate = useNavigate();
  return (
    <div className="h-full flex items-center flex-col justify-center gap-3">
      <p className="text-6xl text-slate-400 font-pfs">404</p>
      <p className="text-3xl  font-pfs">Page not found</p>
      <button
        onClick={() => navigate("/")}
        className="bg-black text-white font-pfs px-3 py-1 rounded-md cursor-pointer"
      >
        Go back
      </button>
    </div>
  );
};

export default PageNotFound;
