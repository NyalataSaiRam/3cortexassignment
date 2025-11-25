import axios, { AxiosError } from "axios";
import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Delete, DeleteIcon, LoaderCircle, SquareX, Trash } from "lucide-react";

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

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const deleteBooking = async (bookingId) => {
    setDeleting(true);
    setDeletingId(bookingId);

    try {
      const response = await axios.delete(
        `${import.meta.env.VITE_BASE_URL}/booking/${bookingId}`,
        {
          withCredentials: true,
        }
      );

      const bs = bookings.filter((b) => b.id != bookingId);
      setBookings(bs);
    } catch (error) {
      if (error instanceof AxiosError) {
        window.alert(error.response?.data);
      }
    }

    setDeleting(false);
    setDeletingId(null);
  };

  useEffect(() => {
    const fetchBookings = async () => {
      setLoading(true);
      const response = await axios.get(
        `${import.meta.env.VITE_BASE_URL}/booking/`,
        {
          withCredentials: true,
        }
      );

      setBookings([...response.data]);
      setLoading(false);
    };

    fetchBookings();
  }, []);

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

  return (
    <div className="h-full ">
      <h1 className="text-2xl font-bold flex justify-center w-full p-3">
        Bookings
      </h1>
      <table className=" w-full p-3 ">
        <thead>
          <tr className="text-xl font-bold capitalize bg-slate-300 border-b">
            <td>full name</td>
            <td>phone no.</td>
            <td>pick up</td>
            <td>destination</td>
            <td>time</td>
            <td>date</td>
            <td>vehicle</td>
            <td>action</td>
          </tr>
        </thead>
        <tbody className="">
          {bookings.length != 0 &&
            bookings.map((booking) => (
              <tr className="hover:bg-slate-100 transition-all duration-200 ease-out ">
                <td>{booking.fullname}</td>
                <td>{booking.phone}</td>
                <td>{booking.pickup}</td>
                <td>{booking.destination}</td>
                <td>{booking.time}</td>
                <td>{booking.date}</td>
                <td>{booking.vehicle.name}</td>
                <td
                  className="hover:text-black text-slate-400 cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteBooking(booking.id);
                  }}
                >
                  {deleting && deletingId == booking.id ? (
                    <motion.div
                      variants={loaderVariants}
                      initial="initial"
                      animate="animate"
                      className="inline-block w-fit h-fit "
                    >
                      <LoaderCircle color="black" />
                    </motion.div>
                  ) : (
                    <Trash />
                  )}
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
};

export default Bookings;
