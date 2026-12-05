
package com.jobtrack;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/api/applications")
public class jobApplicationController {

    @Autowired
    private jobApplicationRepository repository;

    @Autowired
    private UserRepository userRepository;

    // Get the currently logged-in user
    private User getLoggedInUser(Authentication authentication) {

        String email = authentication.getName();

        System.out.println("Logged-in email: " + email);

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found!"));

        System.out.println("Logged-in user ID: " + user.getId());

        return user;
    }

    // Get applications belonging to the logged-in user
    @GetMapping
    public List<jobApplication> getAllApplications(
            Authentication authentication) {

        User user = getLoggedInUser(authentication);

        return repository.findByUserId(user.getId());
    }

    // Add a new application
    @PostMapping
    public jobApplication addApplication(
            @RequestBody jobApplication application,
            Authentication authentication) {

        User user = getLoggedInUser(authentication);

        application.setUser(user);

        return repository.save(application);
    }

    // Delete an application only if it belongs to the logged-in user
    @DeleteMapping("/{id}")
    public void deleteApplication(
            @PathVariable Long id,
            Authentication authentication) {

        User user = getLoggedInUser(authentication);

        jobApplication existing = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Application not found!"));

        if (existing.getUser() == null ||
                !existing.getUser().getId().equals(user.getId())) {

            throw new RuntimeException("Access denied!");
        }

        repository.delete(existing);
    }

    // Update an application only if it belongs to the logged-in user
    @PutMapping("/{id}")
    public jobApplication updateApplication(
            @PathVariable Long id,
            @RequestBody jobApplication application,
            Authentication authentication) {

        User user = getLoggedInUser(authentication);

        jobApplication existing = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Application not found!"));

        if (existing.getUser() == null ||
                !existing.getUser().getId().equals(user.getId())) {

            throw new RuntimeException("Access denied!");
        }

        existing.setCompany(application.getCompany());
        existing.setJobTitle(application.getJobTitle());
        existing.setLocation(application.getLocation());
        existing.setStatus(application.getStatus());
        existing.setApplicationDate(application.getApplicationDate());
        existing.setJobLink(application.getJobLink());

        return repository.save(existing);
    }
}
