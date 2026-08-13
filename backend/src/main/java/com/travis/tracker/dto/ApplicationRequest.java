package com.travis.tracker.dto;
 
import com.travis.tracker.model.Status;
import jakarta.validation.constraints.NotBlank;

import java.time.LocalDate;

public class ApplicationRequest {

    @NotBlank(message = "company is required")
    private String company;

    @NotBlank(message = "role is required")
    private String role;

    private Status status;

    private LocalDate dateApplied;
    
    private LocalDate deadline;

    private String notes;

    public String getCompany() {
        return company;
    }

    public String getRole() {
        return role;
    }

    public Status getStatus() {
        return status;
    }

    public LocalDate getDateApplied() {
        return dateApplied;
    }

    public LocalDate getDeadline() {
        return deadline;
    }

    public String getNotes() {
        return notes;
    }

    public void setCompany(String company) {
        this.company = company;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public void setStatus(Status status) {
        this.status = status;
    }

    public void setDateApplied(LocalDate dateApplied) {
        this.dateApplied = dateApplied;
    }

    public void setDeadline(LocalDate deadline) {
        this.deadline = deadline;
    }

    public void setNotes(String notes) {
        this.notes = notes;
    }

}