package com.example.server.vehicles;


import jakarta.persistence.*;
import lombok.*;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Table(name = "vehicles")
public class Vehicle {

    @Id
    @GeneratedValue
    private Long id;

    private String image;

    private String name;

    private String description;

    private Long price;
}
