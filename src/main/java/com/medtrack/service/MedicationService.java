package com.medtrack.service;

import com.medtrack.entity.Medication;
import com.medtrack.repository.MedicationRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MedicationService {

    private final MedicationRepository medicationRepository;

    public MedicationService(MedicationRepository medicationRepository) {
        this.medicationRepository = medicationRepository;
    }

    public List<Medication> findAll() {
        return medicationRepository.findAll();
    }

    public Medication findById(Long id) {
        return medicationRepository.findById(id)
                .orElseThrow(() -> new MedicationNotFoundException(id));
    }

    public Medication create(Medication medication) {
        medication.setId(null);
        return medicationRepository.save(medication);
    }

    public Medication update(Long id, Medication medicationDetails) {
        Medication medication = findById(id);
        medication.setPatientName(medicationDetails.getPatientName());
        medication.setMedicineName(medicationDetails.getMedicineName());
        medication.setDosage(medicationDetails.getDosage());
        medication.setMedicationSchedule(medicationDetails.getMedicationSchedule());
        return medicationRepository.save(medication);
    }

    public void delete(Long id) {
        Medication medication = findById(id);
        medicationRepository.delete(medication);
    }
}
