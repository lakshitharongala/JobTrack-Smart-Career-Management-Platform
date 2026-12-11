package com.jobtrack;

import java.util.List;
import java.util.Map;
import java.util.ArrayList;
import java.util.stream.Collectors;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/api/applications")
public class jobApplicationController {

    @Autowired private jobApplicationRepository repository;
    @Autowired private UserRepository userRepository;
    @Autowired private ObjectMapper objectMapper;

    private User getLoggedInUser(Authentication authentication) {
        String email = authentication.getName();
        User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found!"));
        return user;
    }

    @GetMapping
    public List<ApplicationDTO> getAllApplications(Authentication authentication) {
        User user = getLoggedInUser(authentication);
        return repository.findByUserId(user.getId()).stream()
            .map(this::toDTO)
            .collect(Collectors.toList());
    }

    @PostMapping
    public ApplicationDTO addApplication(@RequestBody ApplicationDTO dto, Authentication authentication) {
        User user = getLoggedInUser(authentication);
        jobApplication application = new jobApplication();
        copyToEntity(dto, application);
        application.setUser(user);
        return toDTO(repository.save(application));
    }

    @PutMapping("/{id}")
    public ApplicationDTO updateApplication(@PathVariable Long id, @RequestBody ApplicationDTO dto, Authentication authentication) {
        User user = getLoggedInUser(authentication);
        jobApplication existing = repository.findById(id)
            .orElseThrow(() -> new RuntimeException("Application not found!"));

        if (existing.getUser() == null || !existing.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Access denied!");
        }

        copyToEntity(dto, existing);
        return toDTO(repository.save(existing));
    }

    @DeleteMapping("/{id}")
    public void deleteApplication(@PathVariable Long id, Authentication authentication) {
        User user = getLoggedInUser(authentication);
        jobApplication existing = repository.findById(id)
            .orElseThrow(() -> new RuntimeException("Application not found!"));

        if (existing.getUser() == null || !existing.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Access denied!");
        }
        repository.delete(existing);
    }

    private void copyToEntity(ApplicationDTO dto, jobApplication entity) {
        entity.setCompany(dto.getCompany());
        entity.setJobTitle(dto.getJobTitle());
        entity.setLocation(dto.getLocation());
        entity.setStatus(dto.getStatus());
        entity.setApplicationDate(dto.getApplicationDate());
        entity.setJobLink(dto.getJobLink());
        entity.setFollowUpDate(dto.getFollowUpDate());
        entity.setFollowUpCompleted(dto.isFollowUpCompleted());
        entity.setInterviewDate(dto.getInterviewDate());
        entity.setInterviewTime(dto.getInterviewTime());
        entity.setInterviewRound(dto.getInterviewRound());
        entity.setInterviewNotes(dto.getInterviewNotes());
        entity.setActivityHistoryJson(writeJson(dto.getActivityHistory()));
        entity.setPreparationChecklistJson(writeJson(dto.getPreparationChecklist()));
    }

    private ApplicationDTO toDTO(jobApplication entity) {
        ApplicationDTO dto = new ApplicationDTO();
        dto.setId(entity.getId());
        dto.setCompany(entity.getCompany());
        dto.setJobTitle(entity.getJobTitle());
        dto.setLocation(entity.getLocation());
        dto.setStatus(entity.getStatus());
        dto.setApplicationDate(entity.getApplicationDate());
        dto.setJobLink(entity.getJobLink());
        dto.setFollowUpDate(entity.getFollowUpDate());
        dto.setFollowUpCompleted(entity.isFollowUpCompleted());
        dto.setInterviewDate(entity.getInterviewDate());
        dto.setInterviewTime(entity.getInterviewTime());
        dto.setInterviewRound(entity.getInterviewRound());
        dto.setInterviewNotes(entity.getInterviewNotes());
        dto.setActivityHistory(readJson(entity.getActivityHistoryJson()));
        dto.setPreparationChecklist(readJson(entity.getPreparationChecklistJson()));
        return dto;
    }

    private String writeJson(List<Map<String, Object>> value) {
        try {
            return objectMapper.writeValueAsString(value == null ? new ArrayList<>() : value);
        } catch (Exception exception) {
            throw new RuntimeException("Could not save application details", exception);
        }
    }

    private List<Map<String, Object>> readJson(String value) {
        if (value == null || value.isBlank()) return new ArrayList<>();
        try {
            return objectMapper.readValue(value, new TypeReference<List<Map<String, Object>>>() {});
        } catch (Exception exception) {
            return new ArrayList<>();
        }
    }
}
