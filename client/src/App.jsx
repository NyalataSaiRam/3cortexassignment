import { AnimatePresence, motion } from "motion/react";
import { useContext, useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { AppContext } from "./context/AppContextProvider";

const pageFadeIn = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: { delayChildren: 0.05 },
  },
  exit: { opacity: 0 },
};

const App = () => {
  const location = useLocation();
  const { state, logout } = useContext(AppContext);

  useEffect(() => {}, [state.isloggedIn]);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        variants={pageFadeIn}
        initial="initial"
        animate="animate"
        exit="exit"
        // className="h-full absolute inset-0"
        className="flex h-full flex-col inset-0"
        key={location.pathname}
      >
        <nav className="flex w-full justify-between px-4 py-3 border-b">
          <ul className="flex">
            <li className="font-bold italic text-xl ">
              <Link to={"/"}>
                Go<span className="text-slate-400">Moto</span>
              </Link>
            </li>
          </ul>
          {state.isloggedIn ? (
            <ul className="flex gap-3">
              <motion.li
                transition={{ duration: 0.3, ease: "easeOut" }}
                whileHover={{ color: "gray", scale: 1.05 }}
              >
                <Link to={"/bookings"}>Bookings</Link>
              </motion.li>
              <motion.li
                onClick={(e) => {
                  e.stopPropagation();
                  logout();
                }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                whileHover={{ color: "gray", scale: 1.05 }}
              >
                <Link to={"/"}>Log out</Link>
              </motion.li>
            </ul>
          ) : (
            <ul className="flex gap-3">
              <motion.li
                transition={{ duration: 0.3, ease: "easeOut" }}
                whileHover={{ color: "gray", scale: 1.05 }}
              >
                <Link to={"/signin"}>Sign in</Link>
              </motion.li>
              <motion.li
                transition={{ duration: 0.3, ease: "easeOut" }}
                whileHover={{ color: "gray", scale: 1.05 }}
              >
                <Link to={"/signup"}>Sign up</Link>
              </motion.li>
            </ul>
          )}
        </nav>
        <div className="flex-1 ">
          <Outlet />
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default App;
