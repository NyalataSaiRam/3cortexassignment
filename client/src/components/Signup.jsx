import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { useForm } from "react-hook-form";
import axios, { AxiosError } from "axios";
import { useContext, useState } from "react";
import { AppContext } from "../context/AppContextProvider";
const signupVariant = {
  initial: {
    opacity: 0,
    x: -100,
  },
  animate: {
    opacity: 1,
    x: 0,
    duration: 0.5,
  },
};
const Signup = () => {
  const [loading, setLoading] = useState(false);
  const [error, seterror] = useState(false);
  const [errormsg, seterrormsg] = useState("");
  const { dispatch } = useContext(AppContext);
  const navigate = useNavigate();

  const {
    register,
    watch,
    reset,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({ mode: "onChange" });

  const signup = async (formdata) => {
    delete formdata["confirmPassword"];
    try {
      setLoading(true);
      await axios.post(
        `${import.meta.env.VITE_BASE_URL}/auth/register`,
        formdata,
        { withCredentials: true }
      );

      sessionStorage.setItem(
        "isloggedin",
        JSON.stringify(
          sessionStorage.setItem("isloggedin", JSON.stringify(true))
        )
      );

      dispatch({ type: "LOGIN" });
      setLoading(false);
      navigate("/");
    } catch (err) {
      if (err instanceof AxiosError) {
        seterror(true);
        seterrormsg(err.response?.data);
        setLoading(false);
      }
      seterror(true);
    }

    setTimeout(() => {
      seterror(false);
      seterrormsg("");
    }, 2000);

    reset();
  };

  const password = watch("password");

  return (
    <div className=" h-full content-center">
      <motion.div
        variants={signupVariant}
        className="w-[90%] md:w-[60%] lg:w-[600px] mx-auto font-pfs rounded-md shadow-lg bg-white"
      >
        <h1 className="p-3 capitalize border-b text-lg font-bold ">
          Create an account
        </h1>

        <form
          onSubmit={handleSubmit(signup)}
          className="flex flex-col gap-3 p-3"
        >
          {/* Full Name */}
          <div className="bg-slate-100 p-2 rounded-md">
            <label className="capitalize" htmlFor="fullname">
              Full name
            </label>
            <input
              {...register("fullname", {
                required: "This Field is required",
                minLength: {
                  value: 3,
                  message: "Full name must be atleast 3 characters long",
                },
                pattern: {
                  value: /^[A-Za-z\s'-]+$/,
                  message: "Name can contain only letters",
                },
              })}
              name="fullname"
              type="text"
              className="outline-none bg-white rounded-sm w-full p-2"
              placeholder="John Doe"
            />
            {errors.fullname && (
              <p className="text-xs text-red-400 font-light p-1">
                {errors.fullname.message}
              </p>
            )}
          </div>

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

          {/* Confirm Password */}
          <div className="bg-slate-100 p-2 rounded-md">
            <label className="capitalize" htmlFor="cpassword">
              Confirm password
            </label>

            <input
              {...register("confirmPassword", {
                required: "Confirm Password is required",
                validate: (value) =>
                  value === password || "Passwords do not match",
              })}
              name="confirmPassword"
              type={"password"}
              className="outline-none bg-white rounded-sm w-full p-2"
            />
            {errors.confirmPassword && (
              <p className="text-xs text-red-400 font-light p-1">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          {/* Submit */}
          <button
            disabled={!isValid}
            type="submit"
            className="bg-black w-full p-3 text-white rounded-md hover:shadow-lg duration-300 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer  "
          >
            {loading ? "Creating your account..." : "Create an account"}
          </button>

          {error && (
            <p className="text-red-400 text-xs">
              {errormsg.length != 0
                ? errormsg
                : "Something went wrong, try again."}
            </p>
          )}

          {/* Already have account? */}
          <p className="text-xs text-slate-600 mt-3">
            Already have an account?
            <Link to="/signin">
              <span className="border-b hover:text-black ml-1 duration-300 cursor-pointer">
                Sign in
              </span>
            </Link>
          </p>
        </form>
      </motion.div>
    </div>
  );
};

export default Signup;
