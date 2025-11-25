import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { useForm } from "react-hook-form";
import axios, { AxiosError } from "axios";
import { AppContext } from "../context/AppContextProvider";

const signinVariant = {
  initial: {
    x: 100,
    opacity: 0,
  },
  animate: {
    x: 0,
    opacity: 1,
    duration: 0.5,
  },
};

const Singin = () => {
  const navigate = useNavigate();
  const { dispatch } = useContext(AppContext);
  const [error, seterror] = useState(false);
  const [errormsg, seterrormsg] = useState("");
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({ mode: "onChange" });

  const submitHandler = async (data) => {
    seterror(false);
    try {
      setLoading(true);
      const response = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/auth/authenticate`,
        data,
        { withCredentials: true }
      );
      dispatch({ type: "LOGIN" });
      sessionStorage.setItem(
        "isloggedin",
        JSON.stringify(
          sessionStorage.setItem("isloggedin", JSON.stringify(true))
        )
      );
      setLoading(false);
      navigate("/");
    } catch (err) {
      if (err instanceof AxiosError) {
        seterror(true);

        seterrormsg(err.response?.data);
        setLoading(false);
      }
    }
  };

  return (
    <div className=" h-full content-center">
      <motion.div
        variants={signinVariant}
        className="w-[90%] md:w-[60%] lg:w-[600px] mx-auto font-pfs rounded-md shadow-lg bg-white"
      >
        <h1 className="p-3 capitalize border-b text-lg font-bold ">
          Admin login
        </h1>

        <form
          onSubmit={handleSubmit(submitHandler)}
          className="flex flex-col gap-3 p-3"
        >
          {/* Email */}
          <div className="bg-slate-100 p-2 rounded-md">
            <label className="capitalize" htmlFor="email">
              Email
            </label>
            <input
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Please enter a valid email address",
                },
              })}
              name="email"
              type="email"
              className="outline-none bg-white rounded-sm w-full p-2"
              placeholder="joe@gmail.com"
            />
            {errors.email && (
              <p className="text-xs text-red-400 font-light p-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="bg-slate-100 p-2 rounded-md">
            <label className="capitalize" htmlFor="password">
              Password
            </label>

            <input
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 5,
                  message: "Password must be at least 5 characters",
                },
              })}
              name="password"
              type={"password"}
              className="outline-none bg-white rounded-sm w-full p-2"
            />
            {errors.password && (
              <p className="text-xs text-red-400 font-light p-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Submit */}

          <button
            type="submit"
            disabled={!isValid}
            className="bg-black w-full p-3 text-white rounded-md hover:shadow-lg duration-300 cursor-pointer disabled:cursor-not-allowed"
          >
            {loading ? "logging you in..." : "Sign in"}
          </button>

          {error && (
            <p className="text-red-400 text-xs">
              {errormsg && errormsg.length != 0
                ? errormsg
                : "Something went wrong, try again."}
            </p>
          )}

          {/*  Don't have any account? */}
          <p className="text-xs text-slate-600 mt-3">
            Don't have any account ?
            <Link to="/signup">
              <span className="border-b hover:text-black ml-1 duration-300 cursor-pointer">
                Create account
              </span>
            </Link>
          </p>
        </form>
      </motion.div>
    </div>
  );
};

export default Singin;
