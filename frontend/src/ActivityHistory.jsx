import { useState } from 'react'
import './ActivityHistory.css'

function ActivityHistory({
  activities = [],
  onAddActivity,
  onDeleteActivity,
  onEditActivity
}) {
  const [activityType, setActivityType] = useState('Application Submitted')
  const [activityDate, setActivityDate] = useState(
    new Date().toISOString().split('T')[0]
  )
  const [details, setDetails] = useState('')
  const [editingId, setEditingId] = useState(null)

  const activityTypes = [
    'Application Submitted',
    'Recruiter Contacted',
    'Phone Call Received',
    'Assessment Completed',
    'Interview Scheduled',
    'Follow-up Email Sent',
    'Offer Received',
    'Rejection Received',
    'Other'
  ]

  const resetForm = () => {
    setActivityType('Application Submitted')
    setActivityDate(new Date().toISOString().split('T')[0])
    setDetails('')
    setEditingId(null)
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!details.trim()) {
      alert('Please enter activity details.')
      return
    }

    const activityData = {
      type: activityType,
      date: activityDate,
      details: details.trim()
    }

    if (editingId !== null) {
      if (onEditActivity) {
        onEditActivity(editingId, activityData)
      }
    } else {
      if (onAddActivity) {
        onAddActivity({
          id: Date.now(),
          ...activityData
        })
      }
    }

    resetForm()
  }

  const handleEdit = (activity) => {
    setEditingId(activity.id)
    setActivityType(activity.type)
    setActivityDate(activity.date)
    setDetails(activity.details)

    document.querySelector('.activity-form')?.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    })
  }

  return (
    <div className="activity-history">
      <div className="activity-history-header">
        <h3>Activity History</h3>

        <span className="activity-count">
          {activities.length} {activities.length === 1 ? 'Activity' : 'Activities'}
        </span>
      </div>

      <form className="activity-form" onSubmit={handleSubmit}>
        <div className="activity-form-row">
          <div className="activity-form-group">
            <label>Activity Type</label>

            <select
              value={activityType}
              onChange={(e) => setActivityType(e.target.value)}
            >
              {activityTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div className="activity-form-group">
            <label>Activity Date</label>

            <input
              type="date"
              value={activityDate}
              onChange={(e) => setActivityDate(e.target.value)}
            />
          </div>
        </div>

        <div className="activity-form-group">
          <label>Details</label>

          <textarea
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="Enter details about this activity..."
            rows="3"
          />
        </div>

        <div className="activity-form-buttons">
          <button type="submit" className="add-activity-btn">
            {editingId !== null ? 'Save Changes' : '+ Add Activity'}
          </button>

          {editingId !== null && (
            <button
              type="button"
              className="cancel-edit-btn"
              onClick={resetForm}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="activity-timeline">
        {activities.length === 0 ? (
          <div className="activity-empty">
            <p>No activity recorded yet.</p>
            <span>Add your first activity above.</span>
          </div>
        ) : (
          [...activities]
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .map((activity) => (
              <div className="activity-item" key={activity.id}>
                <div className="activity-timeline-marker"></div>

                <div className="activity-item-content">
                  <div className="activity-item-header">
                    <h4>{activity.type}</h4>

                    <span className="activity-date">
                      {activity.date
                        ? new Date(activity.date).toLocaleDateString()
                        : ''}
                    </span>
                  </div>

                  <p>{activity.details}</p>

                  <div className="activity-actions">
                    <button
                      className="edit-activity-btn"
                      type="button"
                      onClick={() => handleEdit(activity)}
                    >
                      Edit
                    </button>

                    {onDeleteActivity && (
                      <button
                        className="delete-activity-btn"
                        type="button"
                        onClick={() => onDeleteActivity(activity.id)}
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
        )}
      </div>
    </div>
  )
}

export default ActivityHistory