import { ChevronLeftIcon } from "lucide-react";
import React, { useCallback, useContext, useMemo, useState } from "react";
import { motion } from "motion/react";
import { useForm } from "react-hook-form";
import { AppContext } from "../context/AppContextProvider";

const CustomForm = ({ toggleForm, modalRef }) => {
  const { state, dispatch } = useContext(AppContext);

  const minDateAllowed = useMemo(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const minDate = tomorrow.toISOString().split("T")[0];
    return minDate;
  }, []);

  const {
    register,
    handleSubmit,
    reset,

    formState: { errors, isValid },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      price: state.selectedVehicle.price,
      vehicle: state.selectedVehicle.name,
    },
  });

  const submitForm = (data) => {
    delete data["price"];
    delete data["vehicle"];
    data["vehicleId"] = state.selectedVehicle.id;

    dispatch({
      type: "SAVE_BOOKING_DETAILS",
      bookingDetails: structuredClone(data),
    });

    reset();
    modalToggler();
  };

  const modalToggler = useCallback(() => {
    if (modalRef.current) modalRef.current.toggleModal();
  }, []);

  return (
    <div className="h-full flex  flex-col justify-center">
      <p className="p-2 capitalize font-pfs font-semibold underline underline-offset-3">
        fill in your details
      </p>
      <form
        onSubmit={handleSubmit(submitForm)}
        className="w-full grid grid-cols-1 lg:grid-cols-2 gap-2"
      >
        <div className="bg-slate-200 rounded-lg p-2 flex flex-col gap-1 font-pfs font-semibold text-sm">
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
            placeholder="John Doe"
            className="p-1.5 outline-0 bg-white rounded-md"
          />
          {errors.fullname && (
            <p className="text-xs text-red-400 font-light">
              {errors.fullname.message}
            </p>
          )}
        </div>
        <div className="bg-slate-200 rounded-lg p-2 flex flex-col gap-1 font-pfs font-semibold text-sm">
          <label className="capitalize" htmlFor="name">
            Phone no.
          </label>
          <input
            {...register("phone", {
              required: "This Field is required",
              pattern: {
                value: /^[0-9]{10}$/,
                message: "Phone number must be exactly 10 digits",
              },
            })}
            maxLength={10}
            name="phone"
            type="text"
            placeholder="8596741236"
            className="p-1.5 outline-0 bg-white rounded-md"
          />
          {errors.phone && (
            <p className="text-xs font-light text-red-400">
              {errors.phone.message}
            </p>
          )}
        </div>
        <div className="bg-slate-200 rounded-lg p-2 flex flex-col gap-1 font-pfs font-semibold text-sm">
          <label className="capitalize" htmlFor="pickup">
            Pick up location
          </label>
          <input
            {...register("pickup", {
              required: "This Field is required",
              minLength: {
                value: 3,
                message: "Pick up location must be atleast 3 characters long",
              },
            })}
            name="pickup"
            type="text"
            placeholder="Kukatpally"
            className="p-1.5 outline-0 bg-white rounded-md"
          />
          {errors.pickup && (
            <p className="text-xs font-light text-red-400">
              {errors.pickup.message}
            </p>
          )}
        </div>
        <div className="bg-slate-200 rounded-lg p-2 flex flex-col gap-1 font-pfs font-semibold text-sm">
          <label className="capitalize" htmlFor="destination">
            destination
          </label>
          <input
            {...register("destination", {
              required: "This Field is required",
              minLength: {
                value: 3,
                message:
                  "Destination location must be atleast 3 characters long",
              },
            })}
            name="destination"
            type="text"
            placeholder="Kairatabad"
            className="p-1.5 outline-0 bg-white rounded-md"
          />
          {errors.destination && (
            <p className="text-xs font-light text-red-400">
              {errors.destination.message}
            </p>
          )}
        </div>
        <div className="bg-slate-200 rounded-lg p-2 flex flex-col gap-1 font-pfs font-semibold text-sm">
          <label className="capitalize" htmlFor="time">
            time
          </label>
          <input
            {...register("time", {
              required: "This Field is required",
            })}
            name="time"
            type="time"
            className="p-1.5 outline-0 bg-white rounded-md"
          />
          {errors.time && (
            <p className="text-xs font-light text-red-400">
              {errors.time.message}
            </p>
          )}
        </div>
        <div className="bg-slate-200 rounded-lg p-2 flex flex-col gap-1 font-pfs font-semibold text-sm">
          <label className="capitalize" htmlFor="date">
            date
          </label>
          <input
            {...register("date", {
              required: "This Field is required",
              validate: (value) => {
                const selected = new Date(value);
                const today = new Date();

                today.setHours(0, 0, 0, 0);

                if (selected <= today) {
                  return "Date must be in the future";
                }
                return true;
              },
            })}
            min={minDateAllowed}
            name="date"
            type="date"
            className="p-1.5 outline-0 bg-white rounded-md"
          />
          {errors.date && (
            <p className="text-xs font-light text-red-400">
              {errors.date.message}
            </p>
          )}
        </div>
        <div className="bg-slate-200 rounded-lg p-2 flex flex-col gap-1 font-pfs font-semibold text-sm">
          <label className="capitalize" htmlFor="vehicle">
            vehicle
          </label>
          <input
            {...register("vehicle")}
            name="vehicle"
            readOnly
            type="text"
            className="p-1.5 outline-0 bg-white rounded-md"
          />
        </div>
        <div className="bg-slate-200 rounded-lg p-2 flex flex-col gap-1 font-pfs font-semibold text-sm">
          <label className="capitalize" htmlFor="price">
            price (₹)
          </label>
          <input
            {...register("price")}
            readOnly
            name="price"
            type="text"
            className="p-1.5 outline-0 bg-white rounded-md"
          />
        </div>

        <div className="flex lg:col-span-2 items-center justify-between">
          <motion.button
            onClick={(e) => {
              e.preventDefault();
              toggleForm(false);
            }}
            className="bg-black text-white hover:shadow-sm rounded-sm px-3 py-2 cursor-pointer flex items-center justify-center gap-1 capitalize "
          >
            <ChevronLeftIcon />
            back
          </motion.button>
          <motion.button
            type="submit"
            disabled={!isValid}
            className="bg-black text-white rounded-sm hover:shadow-sm px-3 py-2 cursor-pointer capitalize disabled:opacity-50 disabled:cursor-not-allowed"
          >
            confirm
          </motion.button>
        </div>
      </form>
    </div>
  );
};

export default CustomForm;
