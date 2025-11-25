package com.example.server.booking.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class BookingRequest {

    private String fullname;

    private String phone;

    private String pickup;

    private String destination;

    private String time;

    private String date;

    private Long vehicleId;
}
