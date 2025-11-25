import { useContext, useEffect, useRef, useState } from "react";
import { AppContext } from "./context/AppContextProvider";
import axios from "axios";
import { ChevronLeftIcon, ChevronRightIcon, LoaderCircle } from "lucide-react";
import { AnimatePresence } from "motion/react";
import Modal from "./components/Modal";
import Info from "./components/Info";
import CustomForm from "./components/CustomForm";
import { motion } from "motion/react";

const imageVariant = {
  initial: {
    opacity: 0,
    x: 100,
  },
  final: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

const infoVariant = {
  initial: {
    opacity: 0,
    x: -100,
  },
  final: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};
const formVariant = {
  initial: {
    x: 40,
    opacity: 0,
  },
  final: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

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

const Home = () => {
  const { state, dispatch } = useContext(AppContext);

  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [list, setList] = useState([]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const fetchVehicles = async () => {
      setLoading(true);
      const { data } = await axios.get(
        `${import.meta.env.VITE_BASE_URL}/vehicles/`
      );

      setList(data);
      dispatch({
        type: "SAVE_SELECTED_VEHICLE",
        selectedVehicle: structuredClone(data[index]),
      });
      await new Promise((resolve) => {
        setTimeout(() => {
          resolve("");
        }, 200);
      });
      setLoading(false);
    };

    fetchVehicles();
  }, []);

  const modalRef = useRef(null);

  if (loading) {
    return (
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
    );
  }
  return list.length != 0 ? (
    <div className={` flex flex-col h-full justify-center   `}>
      <h1
        className={`text-center font-alexbrush font-semibold text-3xl lg:text-4xl capitalize py-2 ${
          !showForm ? "lg:block" : "hidden lg:block"
        }`}
      >
        Experience Travel, Redefined
      </h1>
      <div className=" flex h-full items-center min-h-0">
        {!showForm && (
          <div className="content-center">
            <button
              className={` ${
                index === 0 ? "cursor-not-allowed" : "cursor-pointer"
              } `}
              onClick={() =>
                setIndex((prev) => {
                  let p = prev;
                  if (p === 0) return 0;
                  p = p - 1;
                  dispatch({
                    type: "SAVE_SELECTED_VEHICLE",
                    selectedVehicle: structuredClone(list[p]),
                  });
                  return p;
                })
              }
            >
              <ChevronLeftIcon
                size={40}
                color={index === 0 ? "gray" : "black"}
              />
            </button>
          </div>
        )}
        <div className=" flex-1 p-2 flex  flex-col-reverse  w-full lg:flex-row gap-2  items-center min-h-0 overflow-hidden h-full">
          <div className="flex-1 w-full  p-1   overflow-y-auto  overflow-x-hidden h-full  ">
            <AnimatePresence mode="wait">
              {showForm ? (
                <motion.div
                  key={showForm}
                  initial="initial"
                  animate="final"
                  variants={formVariant}
                  exit={{ x: 100, opacity: 0 }}
                  className="h-full"
                >
                  <CustomForm
                    item={list[index]}
                    modalRef={modalRef}
                    toggleForm={setShowForm}
                  />
                </motion.div>
              ) : (
                <motion.div
                  key={index}
                  variants={infoVariant}
                  initial="initial"
                  animate="final"
                  exit={{ x: -100, opacity: 0 }}
                  className="h-full"
                >
                  <Info details={list[index]} toggleForm={setShowForm} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              variants={imageVariant}
              exit={{ opacity: 0 }}
              initial="initial"
              animate="final"
              className={`flex-1 flex items-center justify-center content-center   p-1 ${
                showForm && "lg:block hidden"
              }`}
            >
              <img
                className="w-full object-contain"
                src={list[index].image}
                alt=""
              />
            </motion.div>
          </AnimatePresence>
        </div>
        {!showForm && (
          <div className="content-center">
            <button
              className={`${
                index === list.length - 1
                  ? "cursor-not-allowed"
                  : "cursor-pointer"
              } `}
              onClick={() =>
                setIndex((prev) => {
                  let p = prev;
                  if (p === list.length - 1) return list.length - 1;
                  p = p + 1;
                  dispatch({
                    type: "SAVE_SELECTED_VEHICLE",
                    selectedVehicle: structuredClone(list[p]),
                  });
                  return p;
                })
              }
            >
              <ChevronRightIcon
                size={40}
                color={index === list.length - 1 ? "gray" : "black"}
              />
            </button>
          </div>
        )}
      </div>
      <Modal ref={modalRef} />
    </div>
  ) : (
    ""
  );
};

export default Home;
