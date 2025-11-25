package com.example.server.booking;

import com.example.server.booking.dto.BookingRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("api/v1/booking")
@RequiredArgsConstructor
public class BookingController {

    private final BookingService bookingService;

    @GetMapping("/")
    public ResponseEntity<?>  getBookingsList(){
        return ResponseEntity.ok(bookingService.getBookings());
    }

    @PostMapping("/add")
    public ResponseEntity<?> createBooking(
            @RequestBody BookingRequest request
    ){
        return ResponseEntity.ok(bookingService.addBooking(request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteBooking(
            @PathVariable Long id
    ){
        bookingService.deleteBooking(id);
        return ResponseEntity.ok().body("deleted");
    }
}
