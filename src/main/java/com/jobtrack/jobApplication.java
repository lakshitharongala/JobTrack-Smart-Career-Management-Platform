package com.jobtrack;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;

import com.fasterxml.jackson.annotation.JsonIgnore;

@Entity
public class jobApplication {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String company;
    private String jobTitle;
    private String location;
    private String status;
    private String applicationDate;

    @Column(length = 1000)
    private String jobLink;

    private String followUpDate;
    private boolean followUpCompleted;
    private String interviewDate;
    private String interviewTime;
    private String interviewRound;

    @Column(columnDefinition = "LONGTEXT")
    private String interviewNotes;

    @Column(columnDefinition = "LONGTEXT")
    private String activityHistoryJson;

    @Column(columnDefinition = "LONGTEXT")
    private String preparationChecklistJson;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    public Long getId() { return id; }
    public String getCompany() { return company; }
    public void setCompany(String company) { this.company = company; }
    public String getJobTitle() { return jobTitle; }
    public void setJobTitle(String jobTitle) { this.jobTitle = jobTitle; }
    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public String getApplicationDate() { return applicationDate; }
    public void setApplicationDate(String applicationDate) { this.applicationDate = applicationDate; }
    public String getJobLink() { return jobLink; }
    public void setJobLink(String jobLink) { this.jobLink = jobLink; }
    public String getFollowUpDate() { return followUpDate; }
    public void setFollowUpDate(String followUpDate) { this.followUpDate = followUpDate; }
    public boolean isFollowUpCompleted() { return followUpCompleted; }
    public void setFollowUpCompleted(boolean followUpCompleted) { this.followUpCompleted = followUpCompleted; }
    public String getInterviewDate() { return interviewDate; }
    public void setInterviewDate(String interviewDate) { this.interviewDate = interviewDate; }
    public String getInterviewTime() { return interviewTime; }
    public void setInterviewTime(String interviewTime) { this.interviewTime = interviewTime; }
    public String getInterviewRound() { return interviewRound; }
    public void setInterviewRound(String interviewRound) { this.interviewRound = interviewRound; }
    public String getInterviewNotes() { return interviewNotes; }
    public void setInterviewNotes(String interviewNotes) { this.interviewNotes = interviewNotes; }
    public String getActivityHistoryJson() { return activityHistoryJson; }
    public void setActivityHistoryJson(String activityHistoryJson) { this.activityHistoryJson = activityHistoryJson; }
    public String getPreparationChecklistJson() { return preparationChecklistJson; }
    public void setPreparationChecklistJson(String preparationChecklistJson) { this.preparationChecklistJson = preparationChecklistJson; }

    @JsonIgnore
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
}
