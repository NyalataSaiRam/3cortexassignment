package com.example.server.booking;

import com.example.server.booking.dto.BookingRequest;
import com.example.server.booking.dto.BookingResponse;
import com.example.server.vehicles.Vehicle;
import com.example.server.vehicles.VehicleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BookingServiceImpl implements BookingService{

    private final BookingRepository bookingRepository;
    private final VehicleRepository vehicleRepository;

    @Override
    public List<BookingResponse> getBookings() {

        var bookings = bookingRepository.findAll();

        Set<Long> vehicleIds = bookings.stream().map(Booking::getVehicleId).collect(Collectors.toSet());

        List<Vehicle> vehicles = vehicleRepository.findAllById(vehicleIds);

        Map<Long, Vehicle> vehiclesMap = vehicles.stream().collect(Collectors.toMap(Vehicle::getId, v -> v));


        return bookings.stream().map(b -> {
            return BookingResponse.builder()
                    .id(b.getId())
                    .fullname(b.getFullname())
                    .phone(b.getPhone())
                    .pickup(b.getPickup())
                    .destination(b.getDestination())
                    .time(b.getTime())
                    .date(b.getDate())
                    .vehicle(vehiclesMap.get(b.getVehicleId()))
                    .build();
        }).toList();
    }

    @Override
    public Booking addBooking(BookingRequest request) {
        vehicleRepository.findById(request.getVehicleId()).orElseThrow(() -> new RuntimeException("Vehicle not found"));

        var booking = Booking.builder()
                .fullname(request.getFullname())
                .phone(request.getPhone())
                .pickup(request.getPickup())
                .destination(request.getDestination())
                .time(request.getTime())
                .date(request.getDate())
                .vehicleId(request.getVehicleId())
                .build();

        return bookingRepository.save(booking);
    }

    @Override
    public void deleteBooking(Long id) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        bookingRepository.delete(booking);
    }
}
