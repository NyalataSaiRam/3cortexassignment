package com.example.server.vehicles;

import java.util.List;

public interface VehicleService {
    List<Vehicle> getVehicles();
    void addVehicle(VehicleDTO vehicle);
    void clearVehicles();
}
