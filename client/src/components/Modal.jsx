import React, {
  forwardRef,
  useContext,
  useImperativeHandle,
  useState,
} from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check } from "lucide-react";
import { useForm } from "react-hook-form";
import { AppContext } from "../context/AppContextProvider";
import axios, { AxiosError } from "axios";

const modalVariant = {
  initial: {
    opacity: 0,
  },
  final: {
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

const Modal = forwardRef(({}, ref) => {
  const [showModal, setShowModal] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState(false);
  const [data, setData] = useState({});
  const [formError, setFormError] = useState(false);
  const [errormsg, seterrormsg] = useState("");
  const [loading, setLoading] = useState(false);

  const {
    state: { selectedVehicle, bookingDetails },
    dispatch,
  } = useContext(AppContext);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm({ mode: "onChange" });

  const proceedWithPayment = async (paymentData) => {
    setFormError(false);
    setLoading(true);
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/booking/add`,
        bookingDetails,
        { withCredentials: true }
      );

      setData(response.data);
    } catch (error) {
      if (error instanceof AxiosError) {
        seterrormsg(error.response?.data);
        setFormError(true);
      }
    }

    setLoading(false);
    setPaymentStatus(true);
    reset();
    setTimeout(() => {
      setPaymentStatus(false);
      setShowModal(false);
    }, 2000);
  };

  useImperativeHandle(ref, () => ({
    toggleModal() {
      setShowModal(true);
    },
  }));

  return (
    <AnimatePresence mode="wait">
      {showModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          exit={{ opacity: 0 }}
          onClick={() => setShowModal(false)}
          className="h-full w-full absolute top-0 left-0 bg-black/60 content-center "
        >
          {paymentStatus ? (
            <div
              variants={modalVariant}
              initial="initial"
              animate="final"
              onClick={(e) => {
                e.stopPropagation();
              }}
              className="lg:w-[30%] w-[90%] mx-auto bg-white p-3 rounded-lg shadow-2xl font-pfs flex gap-3 flex-col"
            >
              <h1 className="font-semibold text-center border-b capitalize">
                payment status
              </h1>
              {formError ? (
                <p className="text-red-400 p-3 tex-xl">
                  {errormsg && errormsg.length != 0
                    ? errormsg
                    : "Cannot process your request. Please try later."}
                </p>
              ) : (
                <div className="flex flex-col items-center justify-center">
                  <div className="inline-block rounded-full text-white p-3 bg-green-400">
                    <Check />
                  </div>
                  <p className="capitalize mt-2">payment successful</p>
                  <div className="w-full mt-3 capitalize text-xs border-t p-2">
                    <p>
                      transaction ID: <span>{data.id}</span>
                    </p>

                    <p>payment mode: Online</p>
                    <p className="capitalize">
                      amount paid: ₹ {selectedVehicle.price}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <motion.div
              variants={modalVariant}
              initial="initial"
              animate="final"
              onClick={(e) => {
                e.stopPropagation();
              }}
              className="lg:w-[30%] w-[90%] mx-auto bg-white p-3 rounded-lg shadow-2xl"
            >
              <p className="lg:text-2xl  font-pfs font-semibold border-b">
                Payment window
              </p>
              <form
                onSubmit={handleSubmit(proceedWithPayment)}
                className="grid grid-cols-1 lg:grid-cols-2 gap-3 mt-3 font-pfs  lg:text-lg text-sm"
              >
                <div className="bg-slate-100 p-2 flex lg:col-span-2 flex-col rounded-lg">
                  <label htmlFor="card_no">Debit card number</label>
                  <input
                    {...register("card_no", {
                      required: "This field is required",
                      pattern: {
                        value: /^\d{16}$/,
                        message: "Card number must be exactly 16 digits",
                      },
                    })}
                    maxLength={16}
                    placeholder="1234567812345678"
                    type="text"
                    name="card_no"
                    className="bg-white px-2 py-1 rounded-md outline-0"
                  />
                  {errors.card_no && (
                    <p className="text-xs text-red-400 font-light">
                      {errors.card_no.message}
                    </p>
                  )}
                </div>
                <div className="bg-slate-100 p-2 flex  flex-col rounded-lg">
                  <label htmlFor="expiry">Expiration</label>
                  <input
                    {...register("expiry", {
                      required: "Expiry date is required",
                      validate: (value) => {
                        const today = new Date();
                        const selected = new Date(value + "-01"); // add day to compare

                        if (selected <= today) {
                          return "Expiry must be a future month";
                        }
                      },
                    })}
                    type="month"
                    name="expiry"
                    className="bg-white px-2 py-1 rounded-md outline-0"
                  />
                  {errors.expiry && (
                    <p className="text-xs text-red-400 font-light">
                      {errors.expiry.message}
                    </p>
                  )}
                </div>
                <div className="bg-slate-100 p-2 flex  flex-col rounded-lg">
                  <label htmlFor="cvv">CVV</label>
                  <input
                    maxLength={3}
                    {...register("cvv", {
                      required: "This field is required",
                      pattern: {
                        value: /^\d{3}$/,
                        message: "CVV number must be exactly 3 digits",
                      },
                    })}
                    type="text"
                    name="cvv"
                    className="bg-white px-2 py-1 rounded-md outline-0"
                  />
                  {errors.cvv && (
                    <p className="text-xs text-red-400 font-light">
                      {errors.cvv.message}
                    </p>
                  )}
                </div>
                <div className="bg-slate-100 p-2 flex lg:col-span-2 flex-col rounded-lg">
                  <label htmlFor="name">Name on card</label>
                  <input
                    {...register("name", {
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
                    type="text"
                    name="name"
                    className="bg-white px-2 py-1 rounded-md outline-0 uppercase"
                  />
                  {errors.name && (
                    <p className="text-xs text-red-400 font-light">
                      {errors.name.message}
                    </p>
                  )}
                </div>
                <button
                  disabled={!isValid}
                  type="submit"
                  className="bg-yellow-300 p-3 rounded-lg lg:col-span-2 capitalize font-semibold hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  {loading ? "Processing your payment..." : "Continue"}
                </button>
              </form>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
});

export default Modal;
