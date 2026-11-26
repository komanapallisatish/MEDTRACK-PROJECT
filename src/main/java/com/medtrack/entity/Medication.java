package com.medtrack.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

@Entity
@Table(name = "medications")
public class Medication {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Patient name is required.")
    @Size(max = 100, message = "Patient name must be 100 characters or fewer.")
    @Column(nullable = false, length = 100)
    private String patientName;

    @NotBlank(message = "Medicine name is required.")
    @Size(max = 120, message = "Medicine name must be 120 characters or fewer.")
    @Column(nullable = false, length = 120)
    private String medicineName;

    @NotBlank(message = "Dosage is required.")
    @Size(max = 100, message = "Dosage must be 100 characters or fewer.")
    @Column(nullable = false, length = 100)
    private String dosage;

    @NotBlank(message = "Medication schedule is required.")
    @Size(max = 255, message = "Medication schedule must be 255 characters or fewer.")
    @Column(nullable = false, length = 255)
    private String medicationSchedule;

    public Medication() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getPatientName() {
        return patientName;
    }

    public void setPatientName(String patientName) {
        this.patientName = patientName;
    }

    public String getMedicineName() {
        return medicineName;
    }

    public void setMedicineName(String medicineName) {
        this.medicineName = medicineName;
    }

    public String getDosage() {
        return dosage;
    }

    public void setDosage(String dosage) {
        this.dosage = dosage;
    }

    public String getMedicationSchedule() {
        return medicationSchedule;
    }

    public void setMedicationSchedule(String medicationSchedule) {
        this.medicationSchedule = medicationSchedule;
    }
}
