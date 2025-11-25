package com.example.server.booking.dto;

import com.example.server.vehicles.Vehicle;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class BookingResponse {
    private Long id;

    private String fullname;

    private String phone;

    private String pickup;

    private String destination;

    private String time;

    private String date;

    private Vehicle vehicle;
}
