package com.example.server.vehicles;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/vehicles")
@RequiredArgsConstructor
public class VehicleController {

    private final VehicleService vehicleService;

    @GetMapping("/")
    public ResponseEntity<?> getListOfVehicles(){
        System.out.println("-------------------------------------");
        System.out.println("invoked");
        System.out.println("-------------------------------------");
            var vehicles = vehicleService.getVehicles();
            return ResponseEntity.ok(vehicles);

    }

    @PostMapping("/")
    public ResponseEntity<?> addVehicle(
            @RequestBody VehicleDTO vehicle
    ){

        vehicleService.addVehicle(vehicle);
        return ResponseEntity.status(HttpStatus.CREATED).body("Created");
    }

    @DeleteMapping("/")
    public ResponseEntity<?> deleteAll(){
        vehicleService.clearVehicles();
        return ResponseEntity.status(HttpStatus.ACCEPTED).body("Deleted");
    }

}
