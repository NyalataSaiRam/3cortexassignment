package com.example.server.booking;

import com.example.server.booking.dto.BookingRequest;
import com.example.server.booking.dto.BookingResponse;

import java.util.List;

public interface BookingService {
    List<BookingResponse> getBookings();
    Booking addBooking(BookingRequest request);
    void deleteBooking(Long id);
}