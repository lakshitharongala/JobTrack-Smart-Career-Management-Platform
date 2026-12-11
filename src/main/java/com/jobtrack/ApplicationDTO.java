package com.jobtrack;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

public class ApplicationDTO {
    private Long id;
    private String company;
    private String jobTitle;
    private String location;
    private String status;
    private String applicationDate;
    private String jobLink;
    private String followUpDate;
    private boolean followUpCompleted;
    private String interviewDate;
    private String interviewTime;
    private String interviewRound;
    private String interviewNotes;
    private List<Map<String, Object>> activityHistory = new ArrayList<>();
    private List<Map<String, Object>> preparationChecklist = new ArrayList<>();

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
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
    public List<Map<String, Object>> getActivityHistory() { return activityHistory; }
    public void setActivityHistory(List<Map<String, Object>> activityHistory) { this.activityHistory = activityHistory; }
    public List<Map<String, Object>> getPreparationChecklist() { return preparationChecklist; }
    public void setPreparationChecklist(List<Map<String, Object>> preparationChecklist) { this.preparationChecklist = preparationChecklist; }
}
