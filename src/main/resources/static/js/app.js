const API_URL = "/api/medications";

const form = document.querySelector("#medication-form");
const list = document.querySelector("#medication-list");
const statusMessage = document.querySelector("#status-message");
const formTitle = document.querySelector("#form-title");
const saveButton = document.querySelector("#save-button");
const cancelEditButton = document.querySelector("#cancel-edit-button");

async function request(url, options = {}) {
    const response = await fetch(url, options);

    if (response.status === 204) {
        return null;
    }

    const body = await response.json().catch(() => null);
    if (!response.ok) {
        const fieldErrors = body?.errors ? Object.values(body.errors).join(" ") : "";
        const message = [body?.message, fieldErrors].filter(Boolean).join(" ");
        throw new Error(message || `Request failed with status ${response.status}.`);
    }

    return body;
}

function showStatus(message, type = "success") {
    statusMessage.textContent = message;
    statusMessage.className = `alert alert-${type}`;
}

function clearStatus() {
    statusMessage.textContent = "";
    statusMessage.className = "alert d-none";
}

function addCell(row, value) {
    const cell = document.createElement("td");
    cell.textContent = value;
    row.append(cell);
}

function renderMedications(medications) {
    list.replaceChildren();

    if (medications.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");
        cell.colSpan = 5;
        cell.className = "text-center text-secondary py-4";
        cell.textContent = "No medications yet. Use the form to add the first record.";
        row.append(cell);
        list.append(row);
        return;
    }

    medications.forEach((medication) => {
        const row = document.createElement("tr");
        row.dataset.id = medication.id;
        addCell(row, medication.patientName);
        addCell(row, medication.medicineName);
        addCell(row, medication.dosage);
        addCell(row, medication.medicationSchedule);

        const actions = document.createElement("td");
        actions.className = "action-buttons";

        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.className = "btn btn-sm btn-outline-primary me-1";
        editButton.dataset.action = "edit";
        editButton.textContent = "Edit";

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "btn btn-sm btn-outline-danger";
        deleteButton.dataset.action = "delete";
        deleteButton.textContent = "Delete";

        actions.append(editButton, deleteButton);
        row.append(actions);
        list.append(row);
    });
}

async function loadMedications() {
    try {
        const medications = await request(API_URL);
        renderMedications(medications);
        return true;
    } catch (error) {
        list.replaceChildren();
        showStatus(`Could not load medication records. ${error.message}`, "danger");
        return false;
    }
}

function resetForm() {
    form.reset();
    document.querySelector("#medication-id").value = "";
    formTitle.textContent = "Add a medication";
    saveButton.textContent = "Save medication";
    cancelEditButton.classList.add("d-none");
}

function startEditing(medication) {
    document.querySelector("#medication-id").value = medication.id;
    document.querySelector("#patient-name").value = medication.patientName;
    document.querySelector("#medicine-name").value = medication.medicineName;
    document.querySelector("#dosage").value = medication.dosage;
    document.querySelector("#medication-schedule").value = medication.medicationSchedule;
    formTitle.textContent = "Update medication";
    saveButton.textContent = "Update medication";
    cancelEditButton.classList.remove("d-none");
    document.querySelector("#patient-name").focus();
}

form.addEventListener("submit", async (event) => {
    event.preventDefault();
    clearStatus();

    if (!form.reportValidity()) {
        return;
    }

    const medicationId = document.querySelector("#medication-id").value;
    const medication = {
        patientName: document.querySelector("#patient-name").value.trim(),
        medicineName: document.querySelector("#medicine-name").value.trim(),
        dosage: document.querySelector("#dosage").value.trim(),
        medicationSchedule: document.querySelector("#medication-schedule").value.trim()
    };

    try {
        await request(medicationId ? `${API_URL}/${medicationId}` : API_URL, {
            method: medicationId ? "PUT" : "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(medication)
        });
        resetForm();
        const refreshed = await loadMedications();
        if (refreshed) {
            showStatus(medicationId ? "Medication updated." : "Medication added.");
        } else {
            statusMessage.textContent += " The save succeeded, but the list could not be refreshed.";
        }
    } catch (error) {
        showStatus(error.message, "danger");
    }
});

list.addEventListener("click", async (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button) {
        return;
    }

    const row = button.closest("tr");
    const medicationId = row.dataset.id;

    if (button.dataset.action === "edit") {
        try {
            const medication = await request(`${API_URL}/${medicationId}`);
            clearStatus();
            startEditing(medication);
        } catch (error) {
            showStatus(error.message, "danger");
        }
        return;
    }

    if (button.dataset.action === "delete"
        && window.confirm("Delete this medication record?")) {
        try {
            await request(`${API_URL}/${medicationId}`, { method: "DELETE" });
            if (document.querySelector("#medication-id").value === medicationId) {
                resetForm();
            }
            const refreshed = await loadMedications();
            if (refreshed) {
                showStatus("Medication deleted.");
            } else {
                statusMessage.textContent += " The deletion succeeded, but the list could not be refreshed.";
            }
        } catch (error) {
            showStatus(error.message, "danger");
        }
    }
});

cancelEditButton.addEventListener("click", resetForm);
document.querySelector("#refresh-button").addEventListener("click", loadMedications);
loadMedications();
