package com.example.server.vehicles;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class VehicleServiceImp implements VehicleService {

    private final VehicleRepository vehicleRepository;

    @Override
    public List<Vehicle> getVehicles() {
        return vehicleRepository.findAll();
    }

    @Override
    public void addVehicle(VehicleDTO request) {
        var vehicle = Vehicle.builder()
                .name(request.getName())
                .image(request.getImage())
                .description(request.getDescription())
                .price(request.getPrice()).build();

        vehicleRepository.save(vehicle);
    }

    @Override
    public void clearVehicles() {
        vehicleRepository.deleteAll();
    }
}
