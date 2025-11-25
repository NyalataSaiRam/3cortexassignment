import axios from "axios";
import { LoaderCircle } from "lucide-react";
import { createContext, useEffect, useReducer, useState } from "react";
import { motion } from "motion/react";

export const AppContext = createContext();

const logoutfunc = async (dispatch, setLoading) => {
  try {
    setLoading(true);
    await axios.get(`${import.meta.env.VITE_BASE_URL}/auth/logout`, {
      withCredentials: true,
    });

    sessionStorage.clear();
    dispatch({ type: "LOGOUT" });
    setLoading(false);
  } catch (error) {
    console.error(error);
  }
};

function reducer(state, action) {
  switch (action.type) {
    case "SAVE_SELECTED_VEHICLE":
      return { ...state, selectedVehicle: action.selectedVehicle };

    case "SAVE_BOOKING_DETAILS":
      return { ...state, bookingDetails: action.bookingDetails };

    case "LOGIN":
      return { ...state, isloggedIn: true };

    case "LOGOUT":
      return { ...state, isloggedIn: false };

    default:
      return state;
  }
}

const loaderVariants = {
  initial: {
    rotate: 0,
  },
  animate: {
    rotate: 360,
    transition: {
      repeat: Infinity,
      type: "tween",
      duration: 1,
    },
  },
};

const AppContextProvider = ({ children }) => {
  const [loading, setLoading] = useState(false);
  const [state, dispatch] = useReducer(reducer, {
    selectedVehicle: null,
    bookingDetails: null,
    isloggedIn: false,
  });

  const logout = () => logoutfunc(dispatch, setLoading);

  useEffect(() => {
    const setLoginDetails = () => {
      if (sessionStorage.getItem("isloggedin")) {
        dispatch({ type: "LOGIN" });
      } else {
        dispatch({ type: "LOGOUT" });
      }
    };

    setLoginDetails();
  }, []);

  return (
    <AppContext.Provider value={{ state, dispatch, logout }}>
      {loading ? (
        <div className="flex items-center justify-center h-full w-full">
          <div className=" inline-block w-fit  p-3">
            <motion.div
              variants={loaderVariants}
              initial="initial"
              animate="animate"
              className="w-fit h-fit"
            >
              <LoaderCircle />
            </motion.div>
          </div>
        </div>
      ) : (
        <>{children}</>
      )}
    </AppContext.Provider>
  );
};

export default AppContextProvider;
