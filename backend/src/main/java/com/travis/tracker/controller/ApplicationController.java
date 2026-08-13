
package com.travis.tracker.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import com.travis.tracker.dto.ApplicationRequest;
import com.travis.tracker.model.Application;
import com.travis.tracker.model.Status;
import com.travis.tracker.repository.ApplicationRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;


import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/applications")
public class ApplicationController {

    private final ApplicationRepository repository;

    public ApplicationController(ApplicationRepository repository) {
        this.repository = repository;
    }
    
    @GetMapping
    public List<Application> getAll() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Application> getById(@PathVariable Long id) {
        return repository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());

    }

    @PostMapping
    public ResponseEntity<Application> create(@Valid @RequestBody ApplicationRequest request) {
        Application application = new Application();
        apply(application, request);
        Application saved = repository.save(application);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Application> update(@PathVariable Long id,
                                              @Valid @RequestBody ApplicationRequest request){
        return repository.findById(id)
                .map(existing -> {
                    apply(existing, request);
                    return ResponseEntity.ok(repository.save(existing));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!repository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        repository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
    
    private void apply(Application application, ApplicationRequest request) {
        application.setCompany(request.getCompany());
        application.setRole(request.getRole());
        application.setStatus(request.getStatus() !=null ? request.getStatus() : Status.NOT_APPLIED);
        application.setDateApplied(request.getDateApplied());
        application.setDeadline(request.getDeadline());
         application.setNotes(request.getNotes());
        }

}
