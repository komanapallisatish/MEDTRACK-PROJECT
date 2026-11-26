package com.medtrack.service;

public class MedicationNotFoundException extends RuntimeException {

    public MedicationNotFoundException(Long id) {
        super("Medication with ID " + id + " was not found.");
    }
}
