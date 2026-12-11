
import { useState, useEffect } from 'react'
import './App.css'
import './FollowUp.css'
import './ActivityHistory.css'
import ApplicationDocuments from './ApplicationDocuments'

const defaultPreparationChecklist = [
  { task: 'Research the company', completed: false },
  { task: 'Review the job description', completed: false },
  { task: 'Prepare your self-introduction', completed: false },
  { task: 'Revise technical concepts', completed: false },
  { task: 'Practice coding questions', completed: false },
  { task: 'Prepare HR questions', completed: false },
  { task: 'Prepare questions for the interviewer', completed: false },
]


const sampleApplications = [
  {
    company: 'Microsoft',
    role: 'Software Engineer',
    status: 'Interview',
    priority: 'High',
    date: '2026-11-25',
    location: 'Hyderabad',
    link: '',
    interviewDate: '',
    interviewTime: '',
    interviewRound: '',
    interviewNotes: '',
  },
  {
    company: 'Amazon',
    role: 'Data Operations Associate',
    status: 'Applied',
    priority: 'High',
    date: '2026-11-24',
    location: 'Bangalore',
    link: '',
    interviewDate: '',
    interviewTime: '',
    interviewRound: '',
    interviewNotes: '',
  },
  {
    company: 'Infosys',
    role: 'Systems Engineer',
    status: 'Assessment',
    priority: 'Medium',
    date: '2026-11-22',
    location: 'Hyderabad',
    link: '',
    interviewDate: '',
    interviewTime: '',
    interviewRound: '',
    interviewNotes: '',
  },
  {
    company: 'Deloitte',
    role: 'Full Stack Developer',
    status: 'Applied',
    priority: 'Low',
    date: '2026-11-20',
    location: 'Pune',
    link: '',
    interviewDate: '',
    interviewTime: '',
    interviewRound: '',
    interviewNotes: '',
  },
]

const emptyForm = {
  company: '',
  role: '',
  location: '',
  date: '',
  status: 'Applied',
  priority: 'Medium',
  link: '',
  followUpDate: '',
  followUpCompleted: false,
  interviewDate: '',
  interviewTime: '',
  interviewRound: '',
  interviewNotes: '',
  activityHistory: [],
  preparationChecklist: defaultPreparationChecklist.map((item) => ({ ...item })),

}

const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:8084').replace(/\/$/, '')
const API_URL = `${API_BASE_URL}/api/applications`

function parseApiArray(value, fallback = []) {
  if (Array.isArray(value)) return value.length ? value : fallback
  if (typeof value === 'string' && value.trim()) {
    try {
      const parsed = JSON.parse(value)
      return Array.isArray(parsed) ? parsed : fallback
    } catch (error) {
      console.error('Could not parse saved JobTrack details:', error)
    }
  }
  return fallback
}

function mapApiApplication(apiApplication, localApplication = {}) {
  return {
    ...emptyForm,
    ...localApplication,
    id: apiApplication.id,
    company: apiApplication.company || '',
    role: apiApplication.jobTitle || '',
    location: apiApplication.location || '',
    status: apiApplication.status || 'Applied',
    date: apiApplication.applicationDate || '',
    link: apiApplication.jobLink || localApplication.link || '',
    priority: localApplication.priority || 'Medium',
    followUpDate: apiApplication.followUpDate || localApplication.followUpDate || '',
    followUpCompleted: apiApplication.followUpCompleted ?? localApplication.followUpCompleted ?? false,
    interviewDate: apiApplication.interviewDate || localApplication.interviewDate || '',
    interviewTime: apiApplication.interviewTime || localApplication.interviewTime || '',
    interviewRound: apiApplication.interviewRound || localApplication.interviewRound || '',
    interviewNotes: apiApplication.interviewNotes || localApplication.interviewNotes || '',
    activityHistory: parseApiArray(apiApplication.activityHistory, localApplication.activityHistory || []),
    preparationChecklist: parseApiArray(apiApplication.preparationChecklist, localApplication.preparationChecklist || defaultPreparationChecklist),
  }
}

function toApiApplication(application) {
  let savedFollowUpDate = application.followUpDate || ''
  if (!savedFollowUpDate && application.date) {
    const followUpDay = new Date(`${application.date}T00:00:00`)
    if (!Number.isNaN(followUpDay.getTime())) {
      followUpDay.setDate(followUpDay.getDate() + 7)
      const year = followUpDay.getFullYear()
      const month = String(followUpDay.getMonth() + 1).padStart(2, '0')
      const day = String(followUpDay.getDate()).padStart(2, '0')
      savedFollowUpDate = `${year}-${month}-${day}`
    }
  }

  return {
    company: application.company,
    jobTitle: application.role,
    location: application.location,
    status: application.status,
    applicationDate: application.date,
    jobLink: application.link || '',
    followUpDate: savedFollowUpDate,
    followUpCompleted: Boolean(application.followUpCompleted),
    interviewDate: application.interviewDate || '',
    interviewTime: application.interviewTime || '',
    interviewRound: application.interviewRound || '',
    interviewNotes: application.interviewNotes || '',
    activityHistory: application.activityHistory || [],
    preparationChecklist: application.preparationChecklist || defaultPreparationChecklist,
  }
}

// Progress Chart Component
function StatusChart({ applications }) {
  const statuses = ['Applied', 'Assessment', 'Interview', 'Rejected', 'Selected']

  const total = applications.length

  const statusColors = {
    Applied: '#3b82f6',
    Assessment: '#f59e0b',
    Interview: '#8b5cf6',
    Rejected: '#ef4444',
    Selected: '#10b981',
  }

  return (
    <div className="chart-container">
      {statuses.map((status) => {
        const count = applications.filter(
          (app) => app.status === status
        ).length

        const percentage =
          total === 0 ? 0 : Math.round((count / total) * 100)

        return (
          <div className="chart-row" key={status}>
            <div className="chart-label">
              <span>{status}</span>
              <strong>
                {count} ({percentage}%)
              </strong>
            </div>

            <div className="chart-track">
              <div
                className="chart-bar"
                style={{
                  width: `${percentage}%`,
                  backgroundColor: statusColors[status],
                }}
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}

function getInterviewCountdown(interviewDate) {
  if (!interviewDate) return '-'

  const interviewDay = new Date(`${interviewDate}T00:00:00`)
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  if (Number.isNaN(interviewDay.getTime())) return '-'

  const difference = Math.ceil((interviewDay - today) / (1000 * 60 * 60 * 24))

  if (difference < 0) return 'Completed'
  if (difference === 0) return 'Today'
  if (difference === 1) return 'Tomorrow'
  return `${difference} days left`
}

function App() {
  const [activeTab, setActiveTab] = useState('Dashboard')
  const [theme, setTheme] = useState(() => localStorage.getItem('jobtrackTheme') || 'light')
  useEffect(() => {
    localStorage.setItem('jobtrackTheme', theme)
    document.documentElement.dataset.jobtrackTheme = theme
    document.body.dataset.jobtrackTheme = theme
  }, [theme])
  const [supportSearch, setSupportSearch] = useState('')
  const [openFaq, setOpenFaq] = useState(null)
  const [supportFeedback, setSupportFeedback] = useState('')
  const [notificationPreferences, setNotificationPreferences] = useState(() => {
    const saved = localStorage.getItem('jobtrackNotificationPreferences')
    return saved ? JSON.parse(saved) : { applicationUpdates: true, interviewReminders: true, followUpReminders: true, dailyGoalReminders: false }
  })
  const [readNotifications, setReadNotifications] = useState(() => {
    const saved = localStorage.getItem('jobtrackReadNotifications')
    return saved ? JSON.parse(saved) : []
  })
  const [showForm, setShowForm] = useState(false)
  const [editingIndex, setEditingIndex] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [priorityFilter, setPriorityFilter] = useState('All')

  const [weeklyApplicationGoal, setWeeklyApplicationGoal] = useState(() => Number(localStorage.getItem('jobtrackWeeklyGoal')) || 20)

  const [applications, setApplications] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('jobtrackApplications') || '[]')
    } catch (error) {
      console.error('Could not read saved JobTrack applications:', error)
      return []
    }
  })
  const [applicationsLoadedFromApi, setApplicationsLoadedFromApi] = useState(false)

  const [formData, setFormData] = useState(emptyForm)
  const [activityTypeDraft, setActivityTypeDraft] = useState('Application Submitted')
  const [activityDateDraft, setActivityDateDraft] = useState(new Date().toISOString().slice(0, 10))
  const [activityNoteDraft, setActivityNoteDraft] = useState('')
  const [profile, setProfile] = useState(() => {
    const savedProfile = localStorage.getItem('jobtrackProfile')
    return savedProfile ? JSON.parse(savedProfile) : { name: '', email: '', phone: '', location: '' }
  })
  const [profileDraft, setProfileDraft] = useState(profile)
  const [hasProfile, setHasProfile] = useState(() => Boolean(localStorage.getItem('jobtrackProfile')))
  const [auth, setAuth] = useState(() => {
    const savedAuth = localStorage.getItem('jobtrackAuth')
    return savedAuth ? JSON.parse(savedAuth) : null
  })
  const [isLoggedIn, setIsLoggedIn] = useState(() => Boolean(localStorage.getItem('jobtrackSession') && localStorage.getItem('jobtrackToken')))

  useEffect(() => {
    if (!isLoggedIn) {
      // Keep showing the applications already saved in this browser while logged out.
      try {
        setApplications(JSON.parse(localStorage.getItem('jobtrackApplications') || '[]'))
      } catch (error) {
        console.error('Could not read saved JobTrack applications:', error)
      }
      setApplicationsLoadedFromApi(true)
      return
    }

    let cancelled = false

    async function loadApplicationsFromApi() {
      try {
        const token = localStorage.getItem('jobtrackToken')
        if (!token) throw new Error('Please log in again.')

        const response = await fetch(API_URL, {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        })

        if (!response.ok) {
          throw new Error(response.status === 403
            ? 'Backend login was rejected (403). Your saved browser applications are still displayed. Please log out and log in again to refresh your session.'
            : 'Could not load applications from backend.')
        }

        const apiApplications = await response.json()
        const localApplications = JSON.parse(localStorage.getItem('jobtrackApplications') || '[]')

        const mappedApplications = apiApplications.map((apiApplication) => {
          const matchingLocal = localApplications.find(
            (localApplication) => String(localApplication.id) === String(apiApplication.id)
          )
          return mapApiApplication(apiApplication, matchingLocal || {})
        })

        // Keep browser-only records too; do not silently discard anything saved locally.
        const backendIds = new Set(apiApplications.map((item) => String(item.id)))
        const browserOnlyApplications = localApplications.filter(
          (item) => !item.id || !backendIds.has(String(item.id))
        )

        if (!cancelled) setApplications([...mappedApplications, ...browserOnlyApplications])
      } catch (error) {
        console.error('JobTrack backend connection:', error)
        // Do not clear or replace the existing browser applications when the API fails.
        if (!cancelled) {
          try {
            setApplications(JSON.parse(localStorage.getItem('jobtrackApplications') || '[]'))
          } catch (storageError) {
            console.error('Could not restore saved JobTrack applications:', storageError)
          }
          window.alert(error.message || 'Could not connect to the JobTrack backend. Your saved browser applications are still available.')
        }
      } finally {
        if (!cancelled) setApplicationsLoadedFromApi(true)
      }
    }

    setApplicationsLoadedFromApi(false)
    loadApplicationsFromApi()
    return () => { cancelled = true }
  }, [isLoggedIn])
  const [loginEmail, setLoginEmail] = useState('')
  const [authView, setAuthView] = useState('welcome')
  const [loginPassword, setLoginPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [profileMenuOpen, setProfileMenuOpen] = useState(false)
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [resetEmail, setResetEmail] = useState('')
  const [resetNewPassword, setResetNewPassword] = useState('')
  const [resetConfirmPassword, setResetConfirmPassword] = useState('')

  useEffect(() => {
    if (!applicationsLoadedFromApi) return
    localStorage.setItem('jobtrackApplications', JSON.stringify(applications))
  }, [applications, applicationsLoadedFromApi])

  const menuItems = ['Dashboard', 'My Applications', 'Interviews', 'Progress']

  const totalApplications = applications.length

  const interviewCount = applications.filter(
    (app) => app.status === 'Interview'
  ).length

  const assessmentCount = applications.filter(
    (app) => app.status === 'Assessment'
  ).length

  const offerCount = applications.filter(
    (app) => app.status === 'Selected'
  ).length

  const rejectedCount = applications.filter(
    (app) => app.status === 'Rejected'
  ).length

  const appliedCount = applications.filter(
    (app) => app.status === 'Applied'
  ).length

  const progressPercent = totalApplications ? Math.round(((interviewCount + offerCount) / totalApplications) * 100) : 0

  const today = new Date()
  const weekStart = new Date(today)
  weekStart.setHours(0, 0, 0, 0)
  const mondayOffset = (weekStart.getDay() + 6) % 7
  weekStart.setDate(weekStart.getDate() - mondayOffset)
  const weekEnd = new Date(weekStart)
  weekEnd.setDate(weekEnd.getDate() + 7)
  const weeklyApplications = applications.filter((application) => {
    if (!application.date) return false
    const applicationDate = new Date(`${application.date}T00:00:00`)
    return applicationDate >= weekStart && applicationDate < weekEnd
  }).length
  const weeklyGoalPercent = weeklyApplicationGoal > 0 ? Math.min(100, Math.round((weeklyApplications / weeklyApplicationGoal) * 100)) : 0
  const weeklyGoalRemaining = Math.max(0, weeklyApplicationGoal - weeklyApplications)

  // Application Success Rates
  const interviewRate =
    totalApplications === 0
      ? 0
      : Math.round((interviewCount / totalApplications) * 100)

  const offerRate =
    totalApplications === 0
      ? 0
      : Math.round((offerCount / totalApplications) * 100)

  const notificationItems = applications.flatMap((application, index) => {
    const items = []
    if (notificationPreferences.applicationUpdates && ['Assessment', 'Interview', 'Rejected', 'Selected'].includes(application.status)) {
      items.push({ id: `status-${index}-${application.company}-${application.status}`, type: 'application', icon: application.status === 'Selected' ? '🎉' : application.status === 'Rejected' ? '📩' : '📌', title: `${application.company}: ${application.status}`, description: `${application.role} application status is ${application.status}.`, date: application.date || '', category: 'Application Update' })
    }
    if (notificationPreferences.interviewReminders && application.status === 'Interview' && application.interviewDate) {
      const days = getInterviewCountdown(application.interviewDate)
      if (days !== 'Completed') items.push({ id: `interview-${index}-${application.interviewDate}`, type: 'interview', icon: '📅', title: `Interview ${days === 'Today' ? 'today' : days === 'Tomorrow' ? 'tomorrow' : 'coming up'}`, description: `${application.company} · ${application.role}${application.interviewTime ? ` at ${application.interviewTime}` : ''}`, date: application.interviewDate, category: 'Interview Reminder' })
    }
    if (notificationPreferences.followUpReminders && getAutomaticFollowUpDate(application.date) && !application.followUpCompleted && !['Selected', 'Rejected'].includes(application.status)) {
      const followDate = getAutomaticFollowUpDate(application.date)
      const category = getFollowUpCategory(followDate)
      items.push({ id: `follow-${index}-${followDate}`, type: 'followup', icon: '🔔', title: `${category} follow-up`, description: `Follow up with ${application.company} about ${application.role}.`, date: followDate, category: 'Follow-up Reminder' })
    }
    return items
  }).sort((a, b) => (a.date || '').localeCompare(b.date || ''))

  const unreadNotificationCount = notificationItems.filter((item) => !readNotifications.includes(item.id)).length

  function markNotificationRead(id) {
    setReadNotifications((previous) => {
      const updated = previous.includes(id) ? previous : [...previous, id]
      localStorage.setItem('jobtrackReadNotifications', JSON.stringify(updated))
      return updated
    })
  }

  function markAllNotificationsRead() {
    const ids = notificationItems.map((item) => item.id)
    setReadNotifications(ids)
    localStorage.setItem('jobtrackReadNotifications', JSON.stringify(ids))
  }

  function updateNotificationPreference(key, value) {
    const updated = { ...notificationPreferences, [key]: value }
    setNotificationPreferences(updated)
    localStorage.setItem('jobtrackNotificationPreferences', JSON.stringify(updated))
  }

  const filteredApplications = applications.filter((application) => {
    const search = searchTerm.toLowerCase()

    const matchesSearch =
      application.company.toLowerCase().includes(search) ||
      application.role.toLowerCase().includes(search) ||
      (application.location || '').toLowerCase().includes(search)

    const matchesStatus =
      statusFilter === 'All' || application.status === statusFilter

    const matchesPriority =
      priorityFilter === 'All' || (application.priority || 'Medium') === priorityFilter

    const matchesTab =
      activeTab !== 'Interviews' || application.status === 'Interview'

    return matchesSearch && matchesStatus && matchesPriority && matchesTab
  })

  function handleInputChange(event) {
    const { name, value } = event.target

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }))
  }

  async function handleSubmit(event) {
    event.preventDefault()

    const newActivity = activityNoteDraft.trim() || activityTypeDraft !== 'Application Submitted'
      ? { id: Date.now(), type: activityTypeDraft, date: activityDateDraft || new Date().toISOString().slice(0, 10), note: activityNoteDraft.trim() }
      : null
    const applicationToSave = {
      ...formData,
      activityHistory: newActivity
        ? [...(formData.activityHistory || []), newActivity]
        : (formData.activityHistory || []),
    }

    try {
      const isEditing = editingIndex !== null
      const existingApplication = isEditing ? applications[editingIndex] : null
      const method = existingApplication?.id ? 'PUT' : 'POST'
      const url = existingApplication?.id
        ? `${API_URL}/${existingApplication.id}`
        : API_URL

      const token = localStorage.getItem('jobtrackToken')
      if (!token) throw new Error('Please log in again.')

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(toApiApplication(applicationToSave)),
      })

      if (!response.ok) throw new Error('Backend could not save this application.')
      const savedApiApplication = await response.json()
      const applicationWithBackendId = mapApiApplication(savedApiApplication, applicationToSave)

      if (isEditing) {
        setApplications((previousApplications) =>
          previousApplications.map((application, index) =>
            index === editingIndex ? applicationWithBackendId : application
          )
        )
      } else {
        setApplications((previousApplications) => [
          applicationWithBackendId,
          ...previousApplications,
        ])
      }

      resetForm()
    } catch (error) {
      console.error('JobTrack save error:', error)
      window.alert('Could not save to the backend. Please check that Spring Boot is running and try again.')
    }
  }

  function handleEdit(application, index) {
    setFormData({
      ...emptyForm,
      ...application,
    })

    setActivityTypeDraft('Application Submitted')
    setActivityDateDraft(new Date().toISOString().slice(0, 10))
    setActivityNoteDraft('')
    setEditingIndex(index)
    setShowForm(true)
  }

  function handleDelete(index) {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this application?'
    )

    if (confirmDelete) {
      const applicationToDelete = applications[index]

      async function deleteApplication() {
        try {
          if (applicationToDelete?.id) {
            const token = localStorage.getItem('jobtrackToken')
            if (!token) throw new Error('Please log in again.')

            const response = await fetch(`${API_URL}/${applicationToDelete.id}`, {
              method: 'DELETE',
              headers: {
                Authorization: `Bearer ${token}`,
              },
            })
            if (!response.ok) throw new Error('Backend could not delete this application.')
          }

          setApplications((previousApplications) =>
            previousApplications.filter((_, i) => i !== index)
          )
        } catch (error) {
          console.error('JobTrack delete error:', error)
          window.alert('Could not delete this application from the backend. Please try again.')
        }
      }

      deleteApplication()
    }
  }

  async function persistApplicationDetails(application) {
    if (!application?.id) return
    const token = localStorage.getItem('jobtrackToken')
    if (!token) return

    const response = await fetch(`${API_URL}/${application.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(toApiApplication(application)),
    })

    if (!response.ok) throw new Error('Could not save application details to the backend.')
  }

  function handleChecklistChange(applicationIndex, taskIndex, completed) {
    const application = applications[applicationIndex]
    if (!application) return

    const checklist = (
      application.preparationChecklist || defaultPreparationChecklist
    ).map((item) => ({ ...item }))

    checklist[taskIndex] = {
      ...checklist[taskIndex],
      completed,
    }

    const updatedApplication = { ...application, preparationChecklist: checklist }
    setApplications((previousApplications) =>
      previousApplications.map((item, index) => index === applicationIndex ? updatedApplication : item)
    )

    persistApplicationDetails(updatedApplication).catch((error) => {
      console.error('JobTrack checklist save error:', error)
      window.alert('Checklist updated in this browser, but could not be synced to the backend.')
    })
  }

  function resetForm() {
    setActivityTypeDraft('Application Submitted')
    setActivityDateDraft(new Date().toISOString().slice(0, 10))
    setActivityNoteDraft('')
    setFormData({ ...emptyForm, preparationChecklist: defaultPreparationChecklist.map((item) => ({ ...item })) })
    setEditingIndex(null)
    setShowForm(false)
  }

  function openAddForm() {
    setActivityTypeDraft('Application Submitted')
    setActivityDateDraft(new Date().toISOString().slice(0, 10))
    setActivityNoteDraft('')
    setEditingIndex(null)
    setFormData({ ...emptyForm, preparationChecklist: defaultPreparationChecklist.map((item) => ({ ...item })) })
    setShowForm(true)
  }

  function formatDate(date) {
    if (!date) return '-'

    return new Date(date + 'T00:00:00').toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  // Refresh follow-up categories at the start of each new day, even if the app stays open.
  const [followUpDateRefresh, setFollowUpDateRefresh] = useState(0)

  useEffect(() => {
    const now = new Date()
    const nextMidnight = new Date(now)
    nextMidnight.setHours(24, 0, 0, 0)
    const timeout = window.setTimeout(() => setFollowUpDateRefresh((value) => value + 1), nextMidnight - now)
    return () => window.clearTimeout(timeout)
  }, [followUpDateRefresh])

  // Automatically schedule a follow-up 7 days after the application date.
  function getAutomaticFollowUpDate(appliedDate) {
    if (!appliedDate) return ''
    const followUpDay = new Date(`${appliedDate}T00:00:00`)
    if (Number.isNaN(followUpDay.getTime())) return ''
    followUpDay.setDate(followUpDay.getDate() + 7)
    const year = followUpDay.getFullYear()
    const month = String(followUpDay.getMonth() + 1).padStart(2, '0')
    const day = String(followUpDay.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  }

  function getFollowUpCategory(followUpDate) {
    if (!followUpDate) return ''
    const followUpDay = new Date(`${followUpDate}T00:00:00`)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    if (Number.isNaN(followUpDay.getTime())) return ''
    if (followUpDay < today) return 'Overdue'
    if (followUpDay.getTime() === today.getTime()) return 'Due Today'
    return 'Upcoming'
  }

  function handleFollowUpComplete(applicationIndex) {
    const application = applications[applicationIndex]
    if (!application) return

    const updatedApplication = { ...application, followUpCompleted: true }
    setApplications((previousApplications) =>
      previousApplications.map((item, index) => index === applicationIndex ? updatedApplication : item)
    )

    persistApplicationDetails(updatedApplication).catch((error) => {
      console.error('JobTrack follow-up save error:', error)
      window.alert('Follow-up updated in this browser, but could not be synced to the backend.')
    })
  }

  if (!isLoggedIn && authView === 'welcome') {
    return (
      <div className="auth-page">
        <section className="auth-card auth-welcome-card">
          <div className="auth-brand">Job<span>Track</span></div>
          <h1>Welcome to JobTrack</h1>
          <p>Manage your job applications, interviews, and career progress in one place.</p>
          <button type="button" className="auth-submit" onClick={() => setAuthView('create')}>Create Profile</button>
          <button type="button" className="auth-secondary auth-login-choice" onClick={() => setAuthView('login')}>Login</button>
        </section>
      </div>
    )
  }

  if (!isLoggedIn && authView === 'create') {
    return (
      <div className="auth-page">
        <section className="auth-card">
          <div className="auth-brand">Job<span>Track</span></div>
          <h1>Create your account</h1>
          <p>Register to start managing your job search.</p>
          <form onSubmit={async (event) => {
            event.preventDefault()
            if (newPassword.length < 6) return window.alert('Password must be at least 6 characters.')
            if (newPassword !== confirmPassword) return window.alert('Passwords do not match.')

            const registrationData = {
              name: profileDraft.name.trim(),
              email: profileDraft.email.trim().toLowerCase(),
              password: newPassword,
            }

            try {
              const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(registrationData),
              })
              const result = await response.json()
              if (!response.ok) throw new Error(result.message || 'Registration failed.')

              const savedProfile = {
                name: result.name || registrationData.name,
                email: result.email || registrationData.email,
                phone: profileDraft.phone,
                location: profileDraft.location,
              }
              const savedAuth = { id: result.id, name: result.name, email: result.email, token: result.token }
              localStorage.setItem('jobtrackProfile', JSON.stringify(savedProfile))
              localStorage.setItem('jobtrackAuth', JSON.stringify(savedAuth))
              localStorage.setItem('jobtrackToken', result.token)
              localStorage.setItem('jobtrackSession', 'true')
              setProfile(savedProfile)
              setProfileDraft(savedProfile)
              setAuth(savedAuth)
              setHasProfile(true)
              setIsLoggedIn(true)
              setNewPassword('')
              setConfirmPassword('')
              setActiveTab('Dashboard')
            } catch (error) {
              window.alert(error.message || 'Could not register. Please check that the backend is running.')
            }
          }}>
            <label>Full Name<input value={profileDraft.name} onChange={(event) => setProfileDraft({ ...profileDraft, name: event.target.value })} placeholder="Full name" required /></label>
            <label>Email<input type="email" value={profileDraft.email} onChange={(event) => setProfileDraft({ ...profileDraft, email: event.target.value })} placeholder="Email address" required /></label>
            <label>Phone Number<input type="tel" value={profileDraft.phone} onChange={(event) => setProfileDraft({ ...profileDraft, phone: event.target.value })} placeholder="Phone number" required /></label>
            <label>Location<input value={profileDraft.location} onChange={(event) => setProfileDraft({ ...profileDraft, location: event.target.value })} placeholder="Location" required /></label>
            <label>Password<input type="password" value={newPassword} onChange={(event) => setNewPassword(event.target.value)} placeholder="At least 6 characters" required /></label>
            <label>Confirm Password<input type="password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} placeholder="Confirm password" required /></label>
            <button type="submit" className="auth-submit">Create Account</button>
            <button type="button" className="auth-secondary" onClick={() => setAuthView('welcome')}>Back</button>
          </form>
        </section>
      </div>
    )
  }

  if (!isLoggedIn && authView === 'forgot') {
    return (
      <div className="auth-page">
        <section className="auth-card">
          <div className="auth-brand">Job<span>Track</span></div>
          <h1>Reset Password</h1>
          <p>Enter your registered email and choose a new password.</p>
          <form onSubmit={async (event) => {
            event.preventDefault()
            if (resetNewPassword !== resetConfirmPassword) {
              window.alert('Passwords do not match!')
              return
            }
            if (resetNewPassword.length < 8) {
              window.alert('Password must contain at least 8 characters!')
              return
            }
            try {
              const response = await fetch(`${API_BASE_URL}/api/auth/reset-password`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: resetEmail.trim().toLowerCase(), newPassword: resetNewPassword }),
              })
              const result = await response.json()
              if (!response.ok) throw new Error(result.message || 'Password reset failed.')
              window.alert(result.message || 'Password reset successfully! You can now log in.')
              setLoginEmail(resetEmail.trim().toLowerCase())
              setLoginPassword('')
              setResetEmail('')
              setResetNewPassword('')
              setResetConfirmPassword('')
              setAuthView('login')
            } catch (error) {
              window.alert(error.message || 'Could not reset password. Please check that the backend is running.')
            }
          }}>
            <label>Email<input type="email" value={resetEmail} onChange={(event) => setResetEmail(event.target.value)} placeholder="Registered email address" required /></label>
            <label>New Password<input type="password" value={resetNewPassword} onChange={(event) => setResetNewPassword(event.target.value)} placeholder="At least 8 characters" minLength={8} required /></label>
            <label>Confirm New Password<input type="password" value={resetConfirmPassword} onChange={(event) => setResetConfirmPassword(event.target.value)} placeholder="Confirm new password" minLength={8} required /></label>
            <button type="submit" className="auth-submit">Reset Password</button>
          </form>
          <button className="auth-secondary" type="button" onClick={() => setAuthView('login')}>Back to Login</button>
        </section>
      </div>
    )
  }

  if (!isLoggedIn && authView === 'login') {
    return (
      <div className="auth-page">
        <section className="auth-card">
          <div className="auth-brand">Job<span>Track</span></div>
          <h1>Welcome Back</h1>
          <p>Login to continue managing your job search.</p>
          <form onSubmit={async (event) => {
            event.preventDefault()
            try {
              const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: loginEmail.trim().toLowerCase(), password: loginPassword }),
              })
              const result = await response.json()
              if (!response.ok) throw new Error(result.message || 'Login failed.')

              const savedProfile = {
                name: result.name || '',
                email: result.email || loginEmail.trim().toLowerCase(),
                phone: profile.phone || '',
                location: profile.location || '',
              }
              const savedAuth = { id: result.id, name: result.name, email: result.email, token: result.token }
              localStorage.setItem('jobtrackProfile', JSON.stringify(savedProfile))
              localStorage.setItem('jobtrackAuth', JSON.stringify(savedAuth))
              localStorage.setItem('jobtrackToken', result.token)
              localStorage.setItem('jobtrackSession', 'true')
              setProfile(savedProfile)
              setProfileDraft(savedProfile)
              setAuth(savedAuth)
              setHasProfile(true)
              setIsLoggedIn(true)
              setLoginPassword('')
              setActiveTab('Dashboard')
            } catch (error) {
              window.alert(error.message || 'Login failed. Please try again.')
            }
          }}>
            <label>Email<input type="email" value={loginEmail} onChange={(event) => setLoginEmail(event.target.value)} placeholder="Enter your email" required /></label>
            <label>Password
              <div className="password-input-wrap">
                <input type={showPassword ? 'text' : 'password'} value={loginPassword} onChange={(event) => setLoginPassword(event.target.value)} placeholder="Enter your password" required />
                <button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)}>{showPassword ? 'Hide' : 'Show'}</button>
              </div>
            </label>
            <button type="submit" className="auth-submit">Login</button>
          </form>
          <button className="auth-secondary" type="button" onClick={() => { setResetEmail(loginEmail); setAuthView('forgot') }}>Forgot password?</button>
          <button className="auth-secondary" type="button" onClick={() => setAuthView('welcome')}>Back</button>
        </section>
      </div>
    )
  }

  return (
    <div className={`app-container jobtrack-theme-${theme}`} data-theme={theme}>
      <aside className="sidebar">
        <h2 className="logo">
          Job<span>Track</span>
        </h2>

        <p className="menu-title">MENU</p>

        {menuItems.map((item) => (
          <button
            key={item}
            className={`menu-item ${activeTab === item ? 'active' : ''}`}
            onClick={() => {
              setActiveTab(item)
              setSearchTerm('')
              setStatusFilter('All')
            }}
          >
            {item}
          </button>
        ))}

        <div className="sidebar-bottom">
          <div className="sidebar-utility-links">
            <button type="button" className="sidebar-utility-item" onClick={() => { setActiveTab('Help & Support'); setSupportSearch(''); setOpenFaq(null) }}>♧ <span>Help &amp; Support</span></button>
            <button type="button" className={`sidebar-utility-item ${activeTab === 'Settings' ? 'active' : ''}`} onClick={() => setActiveTab('Settings')}>⚙ <span>Settings</span></button>
          </div>
          <div className="sidebar-profile-wrap">
            <button
              className="profile"
              type="button"
              onClick={() => { setProfileDraft(profile); setActiveTab('My Profile'); setProfileMenuOpen(false) }}
            >
              <div className="avatar">{(profile.name || 'Lakshitha Rongala').charAt(0).toUpperCase()}</div>
              <div className="profile-details">
                <strong>{profile.name || 'Lakshitha Rongala'}</strong>
                <small>Job Seeker</small>
              </div>
            </button>
            <button className="profile-more-button" type="button" aria-label="Profile options" onClick={() => setProfileMenuOpen(!profileMenuOpen)}>⋯</button>
            {profileMenuOpen && (
              <div className="profile-options-menu">
                <button type="button" onClick={() => { setProfileDraft(profile); setActiveTab('My Profile'); setProfileMenuOpen(false) }}>Edit Profile</button>
                <button type="button" onClick={() => {
                  localStorage.removeItem('jobtrackSession')
                  localStorage.removeItem('jobtrackToken')
                  setAuth(null)
                  setApplications([])
                  setApplicationsLoadedFromApi(false)
                  setIsLoggedIn(false)
                  setLoginEmail(profile.email || '')
                  setActiveTab('Dashboard')
                  setProfileMenuOpen(false)
                }}>Logout</button>
              </div>
            )}
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h1>{activeTab}</h1>

            <p>
              {activeTab === 'Dashboard' &&
                "Welcome back! Here's your job search overview."}

              {activeTab === 'My Applications' &&
                'Manage and track all your job applications.'}

              {activeTab === 'Interviews' &&
                'Manage your interview schedule and preparation.'}

              {activeTab === 'Progress' &&
                'Analyze your job search progress and statistics.'}
              {activeTab === 'Help & Support' && 'Find answers, guides, and help with JobTrack.'}
              {activeTab === 'Settings' && 'Manage your JobTrack preferences.'}\n              {activeTab === 'Notifications' && 'Stay updated on applications, interviews, and follow-ups.'}
            </p>
          </div>

          <button type="button" className="notification-bell-button" aria-label="Open notifications" onClick={() => setActiveTab('Notifications')}>
            <span>🔔</span>{unreadNotificationCount > 0 && <b>{unreadNotificationCount}</b>}
          </button>
          {!['My Profile', 'Help & Support', 'Settings', 'Notifications'].includes(activeTab) && (
            <button className="add-button" onClick={openAddForm}>
              + Add Application
            </button>
          )}
        </header>


        {activeTab === 'Progress' && (
          <>
            <section className="applications-section progress-page-section">
              <div className="section-header">
                <div>
                  <h2>Application Progress</h2>
                  <p>Breakdown of your job application statuses</p>
                </div>
              </div>

              <div className="application-progress-layout">
                <div className="progress-total-circle">
                  <strong>{totalApplications}</strong>
                  <span>Total Applications</span>
                </div>
                <div className="progress-status-grid">
                  <div className="progress-status-card progress-applied">
                    <strong>{appliedCount}</strong>
                    <span>Applied</span>
                  </div>
                  <div className="progress-status-card progress-assessment">
                    <strong>{assessmentCount}</strong>
                    <span>Assessment</span>
                  </div>
                  <div className="progress-status-card progress-interview">
                    <strong>{interviewCount}</strong>
                    <span>Interview</span>
                  </div>
                  <div className="progress-status-card progress-rejected">
                    <strong>{rejectedCount}</strong>
                    <span>Rejected</span>
                  </div>
                  <div className="progress-status-card progress-selected">
                    <strong>{offerCount}</strong>
                    <span>Selected</span>
                  </div>
                </div>
              </div>
            </section>

            <section className="applications-section">
              <div className="section-header">
                <div>
                  <h2>Application Status Chart</h2>
                  <p>Visual overview of your application progress</p>
                </div>
              </div>

              <StatusChart applications={applications} />
            </section>

            <section className="applications-section progress-page-section">
              <div className="section-header">
                <div>
                  <h2>Application Success Rate</h2>
                  <p>Track how many applications progress to interviews and offers</p>
                </div>
              </div>

              <div className="stats-grid">
                <div className="stat-card">
                  <p>Interview Rate</p>
                  <h2>{interviewRate}%</h2>
                  <span>
                    {interviewCount} out of {totalApplications} applications
                  </span>
                </div>

                <div className="stat-card">
                  <p>Offer Rate</p>
                  <h2>{offerRate}%</h2>
                  <span>
                    {offerCount} out of {totalApplications} applications
                  </span>
                </div>
              </div>
            </section>
          </>
        )}



        {activeTab === 'Dashboard' && (
          <section className="dashboard-progress-section">
            <div className="dashboard-progress-grid">
              <div className="dashboard-progress-card">
                <div className="dashboard-progress-copy">
                  <h2>Job Search Progress</h2>
                  <p>Applications that have progressed to interviews or offers</p>
                  <div className="progress-legend">
                    <span><i className="progress-dot progress-dot-success"></i>Interview / Offer</span>
                    <span><i className="progress-dot progress-dot-muted"></i>Other applications</span>
                  </div>
                </div>
                <div className="circular-progress" style={{ '--progress': `${totalApplications ? ((interviewCount + offerCount) / totalApplications) * 360 : 0}deg` }}>
                  <div className="circular-progress-inner">
                    <strong>{totalApplications ? Math.round(((interviewCount + offerCount) / totalApplications) * 100) : 0}%</strong>
                    <span>Progress</span>
                  </div>
                </div>
              </div>
              <div className="weekly-goal-card">
                <div className="weekly-goal-header">
                  <div>
                    <h2>Weekly Job Search Goal</h2>
                    <p>Applications submitted this week</p>
                  </div>
                  <span className="weekly-goal-icon">🎯</span>
                </div>
                <div className="weekly-goal-count">
                  <strong>{weeklyApplications}</strong><span> / {weeklyApplicationGoal} applications</span>
                </div>
                <div className="weekly-goal-track">
                  <div className="weekly-goal-fill" style={{ width: `${weeklyGoalPercent}%` }} />
                </div>
                <div className="weekly-goal-footer">
                  <span>{weeklyGoalPercent}% completed</span>
                  <span>{weeklyGoalRemaining} left to goal</span>
                </div>
                <label className="weekly-goal-target">
                  Weekly target
                  <input type="number" min="1" value={weeklyApplicationGoal} onChange={(event) => {
                    const nextGoal = Math.max(1, Number(event.target.value) || 1)
                    setWeeklyApplicationGoal(nextGoal)
                    localStorage.setItem('jobtrackWeeklyGoal', String(nextGoal))
                  }} />
                </label>
              </div>
            </div>
          </section>
        )}

        {activeTab === 'Dashboard' && (
          <section className="applications-section follow-up-section">
            <div className="section-header">
              <div>
                <h2>Follow-up Reminders</h2>
                <p>Keep track of when to follow up with recruiters</p>
              </div>
            </div>

            {applications.filter((app) => getAutomaticFollowUpDate(app.date) && !app.followUpCompleted && !['Selected', 'Rejected'].includes(app.status)).length > 0 ? (
              <div className="follow-up-list">
                {applications
                  .map((application, originalIndex) => ({ application, originalIndex }))
                  .filter(({ application }) => getAutomaticFollowUpDate(application.date) && !application.followUpCompleted && !['Selected', 'Rejected'].includes(application.status))
                  .sort((a, b) => new Date(getAutomaticFollowUpDate(a.application.date)) - new Date(getAutomaticFollowUpDate(b.application.date)))
                  .map(({ application, originalIndex }) => {
                    const automaticFollowUpDate = getAutomaticFollowUpDate(application.date)
                    const category = getFollowUpCategory(automaticFollowUpDate)
                    const categoryClass = category === 'Overdue'
                      ? 'follow-up-overdue'
                      : category === 'Due Today'
                        ? 'follow-up-today'
                        : 'follow-up-upcoming'

                    return (
                      <div className={`follow-up-card ${categoryClass}`} key={`${application.company}-${automaticFollowUpDate}-${originalIndex}`}>
                        <div className="follow-up-info">
                          <div className="follow-up-heading">
                            <h3>{application.company}</h3>
                            <span className={`follow-up-badge ${categoryClass}`}>{category}</span>
                          </div>
                          <p>{application.role}</p>
                          <span className="follow-up-date">📅 {formatDate(automaticFollowUpDate)}</span>
                        </div>
                        <div className="follow-up-actions">
                          <button className="follow-up-complete-button" onClick={() => handleFollowUpComplete(originalIndex)}>
                            Mark Completed
                          </button>
                          <button className="edit-button" onClick={() => handleEdit(application, originalIndex)}>
                            Edit
                          </button>
                        </div>
                      </div>
                    )
                  })}
              </div>
            ) : (
              <div className="follow-up-empty">
                <p>You're all caught up! 🎉</p>
                <span>Follow-up reminders are automatically scheduled 7 days after each application.</span>
              </div>
            )}
          </section>
        )}

        {activeTab === 'Dashboard' && (
          <section className="applications-section upcoming-section">
            <div className="section-header">
              <div>
                <h2>Upcoming Interviews</h2>
                <p>Your next interview opportunities</p>
              </div>
            </div>

            {applications
              .filter((app) => app.status === 'Interview' && app.interviewDate)
              .filter((app) => getInterviewCountdown(app.interviewDate) !== 'Completed')
              .sort((a, b) => new Date(a.interviewDate) - new Date(b.interviewDate))
              .length > 0 ? (
              applications
                .filter((app) => app.status === 'Interview' && app.interviewDate)
                .filter((app) => getInterviewCountdown(app.interviewDate) !== 'Completed')
                .sort((a, b) => new Date(a.interviewDate) - new Date(b.interviewDate))
                .map((application, index) => {
                  const countdown = getInterviewCountdown(application.interviewDate)
                  const countdownClass =
                    countdown === 'Today' ? 'countdown-today' :
                    countdown === 'Tomorrow' ? 'countdown-tomorrow' : 'countdown-upcoming'

                  return (
                    <div
                      key={`${application.company}-${application.interviewDate}-${index}`}
                      className="upcoming-interview-card"
                    >
                      <div className="upcoming-interview-info">
                        <h3>{application.company}</h3>
                        <p className="interview-role">{application.role}</p>
                        <div className="interview-details">
                          <span>📅 {formatDate(application.interviewDate)}</span>
                          {application.interviewTime && <span>🕒 {application.interviewTime}</span>}
                          {application.interviewRound && <span>🎯 {application.interviewRound}</span>}
                        </div>
                      </div>
                      <span className={`interview-countdown ${countdownClass}`}>
                        {countdown === 'Today' ? 'Today' : countdown === 'Tomorrow' ? 'Tomorrow' : countdown}
                      </span>
                    </div>
                  )
                })
            ) : (
              <div className="no-upcoming-interviews">
                <p>No upcoming interviews scheduled.</p>
                <span>Add an interview date to an application with Interview status.</span>
              </div>
            )}
          </section>
        )}

        {(activeTab === 'Dashboard' ||
          activeTab === 'My Applications') && (
          <section className="applications-section">
            <div className="section-header">
              <div>
                <h2>
                  {activeTab === 'Dashboard'
                    ? 'Recent Applications'
                    : 'All Applications'}
                </h2>

                <p>
                  {activeTab === 'Dashboard'
                    ? 'Keep track of your latest job applications'
                    : 'View, search, filter and manage your applications'}
                </p>
              </div>

              <div className="filter-controls">
                <input
                  className="search-input"
                  type="text"
                  placeholder="Search company, role, location..."
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                />

                <select
                  className="status-filter"
                  value={statusFilter}
                  onChange={(event) => setStatusFilter(event.target.value)}
                >
                  <option value="All">All Statuses</option>
                  <option value="Applied">Applied</option>
                  <option value="Assessment">Assessment</option>
                  <option value="Interview">Interview</option>
                  <option value="Rejected">Rejected</option>
                  <option value="Selected">Selected</option>
                </select>

                <select
                  className="priority-filter"
                  value={priorityFilter}
                  onChange={(event) => setPriorityFilter(event.target.value)}
                >
                  <option value="All">All Priorities</option>
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>
            </div>

            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Company</th>
                    <th>Position</th>
                    <th>Location</th>
                    <th>Status</th>
                    <th>Priority</th>
                    <th>Applied Date</th>
                    <th>Job Link</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredApplications.length > 0 ? (
                    filteredApplications.map((application) => {
                      const originalIndex = applications.indexOf(application)

                      return (
                        <tr key={originalIndex}>
                          <td>
                            <strong>{application.company}</strong>
                          </td>

                          <td>{application.role}</td>

                          <td>{application.location || '-'}</td>

                          <td>
                            <span
                              className={`status ${application.status.toLowerCase()}`}
                            >
                              {application.status}
                            </span>
                          </td>

                          <td>
                            <span className={`priority-badge ${(application.priority || 'Medium').toLowerCase()}`}>
                              {application.priority || 'Medium'}
                            </span>
                          </td>

                          <td>{formatDate(application.date)}</td>

                          <td>
                            {application.link ? (
                              <a
                                href={application.link}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                View Job ↗
                              </a>
                            ) : (
                              '-'
                            )}
                          </td>

                          <td>
                            <div className="action-buttons">
                              <button
                                className="edit-button"
                                onClick={() =>
                                  handleEdit(application, originalIndex)
                                }
                              >
                                Edit
                              </button>

                              <button
                                className="delete-button"
                                onClick={() => handleDelete(originalIndex)}
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      )
                    })
                  ) : (
                    <tr>
                      <td colSpan="8" className="no-results">
                        No applications found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {activeTab === 'My Applications' && (
          <section className="applications-section activity-history-section">
            <div className="section-header">
              <div>
                <h2>Application Activity History</h2>
                <p>Review updates and notes recorded for each application</p>
              </div>
            </div>
            {applications.length > 0 ? applications.map((application, index) => (
              <div className="activity-company-card" key={`${application.company}-${index}`}>
                <div className="activity-company-heading">
                  <div><h3>{application.company}</h3><p>{application.role}</p></div>
                  <span className="activity-count">{(application.activityHistory || []).length} updates</span>
                </div>
                {(application.activityHistory || []).length > 0 ? (
                  <div className="activity-timeline">
                    {[...(application.activityHistory || [])].sort((a, b) => new Date(b.date) - new Date(a.date)).map((activity) => (
                      <div className="activity-item" key={activity.id || `${activity.date}-${activity.type}`}>
                        <span className="activity-dot" />
                        <div className="activity-content">
                          <div className="activity-item-top"><strong>{activity.type}</strong><time>{formatDate(activity.date)}</time></div>
                          {activity.note && <p>{activity.note}</p>}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : <p className="activity-empty">No activity recorded yet. Edit this application to add an update.</p>}
                <button className="activity-add-button" onClick={() => handleEdit(application, index)}>+ Add Update</button>
                <ApplicationDocuments applicationId={`${application.company}-${application.role}`} />
              </div>
            )) : <div className="activity-empty-state">Add an application to start tracking its activity.</div>}
          </section>
        )}

        {activeTab === 'Interviews' && (
          <>
          <section className="applications-section interviews-page-section">
            <div className="section-header">
              <div>
                <h2>Interview Schedule</h2>
                <p>Track your interviews and preparation details</p>
              </div>

              <div className="filter-controls">
                <input
                  className="search-input"
                  type="text"
                  placeholder="Search company or role..."
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                />
              </div>
            </div>

            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Company</th>
                    <th>Job Role</th>
                    <th>Interview Date</th>
                    <th>Countdown</th>
                    <th>Time</th>
                    <th>Round</th>
                    <th>Preparation Notes</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredApplications.length > 0 ? (
                    filteredApplications.map((application) => {
                      const originalIndex = applications.indexOf(application)

                      return (
                        <tr key={originalIndex}>
                          <td>
                            <strong>{application.company}</strong>
                          </td>

                          <td>{application.role}</td>

                          <td>{formatDate(application.interviewDate)}</td>

                          <td>
                            <strong
                              style={{
                                color:
                                  getInterviewCountdown(application.interviewDate) === 'Completed'
                                    ? '#64748b'
                                    : getInterviewCountdown(application.interviewDate) === 'Today'
                                      ? '#dc2626'
                                      : '#2563eb',
                              }}
                            >
                              {getInterviewCountdown(application.interviewDate)}
                            </strong>
                          </td>

                          <td>{application.interviewTime || '-'}</td>

                          <td>{application.interviewRound || '-'}</td>

                          <td>{application.interviewNotes || '-'}</td>

                          <td>
                            <div className="action-buttons">
                              <button
                                className="edit-button"
                                onClick={() =>
                                  handleEdit(application, originalIndex)
                                }
                              >
                                Edit
                              </button>
                            </div>
                          </td>
                        </tr>
                      )
                    })
                  ) : (
                    <tr>
                      <td colSpan="7" className="no-results">
                        No interview applications found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          <section className="applications-section interviews-page-section" style={{ marginTop: '24px' }}>
            <div className="section-header">
              <div>
                <h2>Interview Preparation Checklist</h2>
                <p>Check off your preparation tasks for each interview</p>
              </div>
            </div>

            {applications.filter((app) => app.status === 'Interview').length > 0 ? (
              applications.map((application, originalIndex) => {
                if (application.status !== 'Interview') return null

                const checklist = (
                  application.preparationChecklist || defaultPreparationChecklist
                )
                const completed = checklist.filter((item) => item.completed).length
                const progress = checklist.length
                  ? Math.round((completed / checklist.length) * 100)
                  : 0

                return (
                  <div key={originalIndex} className="checklist-card">
                    <div className="checklist-card-header">
                      <div className="checklist-company-info">
                        <h3>{application.company}</h3>
                        <p className="checklist-role">{application.role}</p>
                        <span className="checklist-countdown">
                          {getInterviewCountdown(application.interviewDate)}
                        </span>
                      </div>
                      <div className="checklist-progress-label">{progress}% <span>complete</span></div>
                    </div>

                    <div className="checklist-progress-track">
                      <div className="checklist-progress-fill" style={{ width: `${progress}%` }} />
                    </div>

                    <div className="checklist-tasks">
                      {checklist.map((item, taskIndex) => (
                        <label key={taskIndex} className={`checklist-task ${item.completed ? 'completed' : ''}`}>
                          <input
                            type="checkbox"
                            checked={Boolean(item.completed)}
                            onChange={(event) =>
                              handleChecklistChange(originalIndex, taskIndex, event.target.checked)
                            }
                          />
                          <span className="checklist-task-text">{item.task}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )
              })
            ) : (
              <p>No interviews yet. Change an application status to Interview to create a preparation checklist.</p>
            )}
          </section>
          </>
        )}

        {activeTab === 'Notifications' && (
          <section className="notifications-page">
            <div className="notifications-overview">
              <div><span className="notification-overview-icon">🔔</span><div><h2>Your notifications</h2><p>Important updates to help keep your job search on track.</p></div></div>
              <button type="button" className="notification-mark-all" onClick={markAllNotificationsRead}>Mark all as read</button>
            </div>
            <div className="notification-preferences-card">
              <div className="notification-card-heading"><div><h2>Notification Preferences</h2><p>Choose which reminders you'd like to receive.</p></div></div>
              {[
                ['applicationUpdates', 'Application Status Updates', 'Updates when applications move to a new status', '📩'],
                ['interviewReminders', 'Interview Reminders', 'Reminders for upcoming interviews', '📅'],
                ['followUpReminders', 'Follow-up Reminders', 'Reminders to follow up with companies', '🔔'],
                ['dailyGoalReminders', 'Daily Job Search Goal', 'Daily motivation to stay on track', '🎯']
              ].map(([key, title, desc, icon]) => (
                <div className="notification-preference-row" key={key}>
                  <span className="notification-preference-icon">{icon}</span><div className="notification-preference-copy"><strong>{title}</strong><span>{desc}</span></div>
                  <label className="notification-toggle"><input type="checkbox" checked={notificationPreferences[key]} onChange={(event) => updateNotificationPreference(key, event.target.checked)} /><span className="notification-toggle-slider" /></label>
                </div>
              ))}
            </div>
            <div className="notification-feed-card">
              <div className="notification-card-heading"><div><h2>Recent Notifications</h2><p>{unreadNotificationCount} unread notification{unreadNotificationCount === 1 ? '' : 's'}</p></div></div>
              {notificationItems.length ? notificationItems.map((item) => (
                <article className={`notification-feed-item ${readNotifications.includes(item.id) ? 'notification-read' : 'notification-unread'}`} key={item.id}>
                  <span className="notification-feed-icon">{item.icon}</span><div className="notification-feed-content"><div className="notification-feed-title-row"><strong>{item.title}</strong><span className="notification-category">{item.category}</span></div><p>{item.description}</p><small>{item.date ? formatDate(item.date) : 'Recently'}</small></div>
                  {!readNotifications.includes(item.id) && <button type="button" className="notification-read-button" onClick={() => markNotificationRead(item.id)}>Mark read</button>}
                </article>
              )) : <div className="notifications-empty"><span>✨</span><h3>You're all caught up!</h3><p>New reminders and application updates will appear here.</p></div>}
            </div>
          </section>
        )}

        {activeTab === 'Settings' && (
          <section className="applications-section jobtrack-settings-page">
            <div className="settings-intro-card">
              <div className="settings-intro-icon">⚙️</div>
              <div>
                <h2>Settings & Preferences</h2>
                <p>Customize your JobTrack experience and manage your account preferences.</p>
              </div>
            </div>

            <div className="settings-grid">
              <article className="jobtrack-setting-card">
                <div className="jobtrack-setting-heading">
                  <span className="jobtrack-setting-icon">👤</span>
                  <div><h3>Account</h3><p>Your personal profile information</p></div>
                </div>
                <div className="settings-account-details">
                  <div><span>Name</span><strong>{profile.name || 'Not added yet'}</strong></div>
                  <div><span>Email</span><strong>{profile.email || 'Not added yet'}</strong></div>
                </div>
                <button type="button" className="settings-action-button" onClick={() => { setProfileDraft(profile); setActiveTab('My Profile') }}>Edit Profile <span>→</span></button>
              </article>

              <article className="jobtrack-setting-card">
                <div className="jobtrack-setting-heading">
                  <span className="jobtrack-setting-icon">🎯</span>
                  <div><h3>Job Search Goal</h3><p>Set your weekly application target</p></div>
                </div>
                <label className="settings-goal-field">Weekly application target
                  <input type="number" min="1" value={weeklyApplicationGoal} onChange={(event) => {
                    const nextGoal = Math.max(1, Number(event.target.value) || 1)
                    setWeeklyApplicationGoal(nextGoal)
                    localStorage.setItem('jobtrackWeeklyGoal', String(nextGoal))
                  }} />
                </label>
                <p className="settings-help-text">Your Dashboard progress will update automatically.</p>
              </article>

              <article className="jobtrack-setting-card">
                <div className="jobtrack-setting-heading">
                  <span className="jobtrack-setting-icon">🔔</span>
                  <div><h3>Notifications</h3><p>Manage the reminders you receive</p></div>
                </div>
                <div className="settings-notification-summary">
                  <span>{Object.values(notificationPreferences).filter(Boolean).length} of {Object.keys(notificationPreferences).length} notification options enabled</span>
                </div>
                <button type="button" className="settings-action-button" onClick={() => setActiveTab('Notifications')}>Manage Notifications <span>→</span></button>
              </article>

              <article className="jobtrack-setting-card">
                <div className="jobtrack-setting-heading">
                  <span className="jobtrack-setting-icon">💾</span>
                  <div><h3>Data & Storage</h3><p>Where your JobTrack information is stored</p></div>
                </div>
                <div className="settings-storage-note">
                  <strong>Browser storage</strong>
                  <p>Your job applications and interview details are saved to your account in the backend. Some preferences and profile settings remain local to this browser.</p>
                </div>
              </article>

              <article className="jobtrack-setting-card settings-theme-card">
                <div className="jobtrack-setting-heading">
                  <span className="jobtrack-setting-icon">🎨</span>
                  <div><h3>Appearance</h3><p>Choose how JobTrack looks on your device</p></div>
                </div>
                <div className="settings-theme-options" role="group" aria-label="Theme selection">
                  <button type="button" className={`settings-theme-option ${theme === 'light' ? 'selected' : ''}`} onClick={() => setTheme('light')}><span className="theme-preview theme-preview-light">☀️</span><strong>Light</strong><small>Bright and clean</small></button>
                  <button type="button" className={`settings-theme-option ${theme === 'dark' ? 'selected' : ''}`} onClick={() => setTheme('dark')}><span className="theme-preview theme-preview-dark">🌙</span><strong>Dark</strong><small>Easy on the eyes</small></button>
                </div>
                <p className="settings-help-text">Your theme preference is saved automatically.</p>
              </article>

              <article className="jobtrack-setting-card settings-security-card">
                <div className="jobtrack-setting-heading">
                  <span className="jobtrack-setting-icon">🔐</span>
                  <div><h3>Account & Security</h3><p>Security options for this demo version</p></div>
                </div>
                <p className="settings-help-text">Password management and secure account syncing will be available after the backend is connected.</p>
              </article>
            </div>
          </section>
        )}

        {activeTab === 'Help & Support' && (
          <section className="applications-section help-support-page">
            <div className="help-center-hero">
              <div className="help-hero-badge">JOBTRACK HELP CENTER</div>
              <h2>How can we help you?</h2>
              <p>Find quick answers, learn how to use JobTrack, or get in touch.</p>
              <div className="help-search-wrap">
                <span className="help-search-symbol">⌕</span>
                <input className="help-search" value={supportSearch} onChange={(event) => setSupportSearch(event.target.value)} placeholder="Search help articles and FAQs..." />
              </div>
            </div>

            <div className="help-quick-grid">
              <article className="help-quick-card help-quick-blue">
                <span className="help-support-icon">📘</span><div><h3>Getting Started</h3><p>Learn the basics of managing your job search.</p></div>
              </article>
              <article className="help-quick-card">
                <span className="help-support-icon">✉️</span><div><h3>Contact Support</h3><p>Need help with something specific?</p></div>
                <a className="help-card-link" href="mailto:support@jobtrack.app?subject=JobTrack%20Support">Email our support team <span>→</span></a>
              </article>
              <article className="help-quick-card">
                <span className="help-support-icon">🐞</span><div><h3>Report a Problem</h3><p>Let us know if something isn't working.</p></div>
                <a className="help-card-link" href="mailto:support@jobtrack.app?subject=JobTrack%20Bug%20Report">Report an issue <span>→</span></a>
              </article>
            </div>

            <div className="help-bottom-grid">
              <div className="help-faq-section">
                <div className="help-section-heading"><div><h2>Frequently Asked Questions</h2><p>Answers to common questions about JobTrack.</p></div><span className="help-faq-count">FAQs</span></div>
                {[
                  ['How do I add a job application?', 'Click + Add Application and enter the company, job role, application date, status, and any other details.'],
                  ['Can I edit an application later?', 'Yes. Open the application and use its Edit option to update the details or status.'],
                  ['How do I track interviews?', 'Change an application status to Interview. It will appear in the Interviews section where you can manage preparation.'],
                  ['Where is my data saved?', 'Your job applications, interview details, activity history, preparation checklist, and follow-up status are saved to your account in the backend. Some preferences remain in this browser.'],
                  ['Can I use JobTrack on another device?', 'Your account-linked job application details are stored in the backend and can be loaded after you log in on another device. Browser-only preferences and profile settings may not sync.']
                ].filter(([question, answer]) => `${question} ${answer}`.toLowerCase().includes(supportSearch.toLowerCase())).map(([question, answer]) => (
                  <div className="help-faq-item" key={question}>
                    <button type="button" onClick={() => setOpenFaq(openFaq === question ? null : question)}>{question}<span>{openFaq === question ? '−' : '+'}</span></button>
                    {openFaq === question && <p>{answer}</p>}
                  </div>
                ))}
                {supportSearch && ![
                  'How do I add a job application?', 'Can I edit an application later?', 'How do I track interviews?', 'Where is my data saved?', 'Can I use JobTrack on another device?'
                ].some((question) => question.toLowerCase().includes(supportSearch.toLowerCase())) && <p className="help-no-results">No matching FAQs found. Try a different keyword.</p>}
              </div>
              <article className="help-feedback-card">
                <div className="help-feedback-head"><span className="help-support-icon">💬</span><div><h3>Share your feedback</h3><p>Your ideas help us improve JobTrack.</p></div></div>
                <form onSubmit={(event) => { event.preventDefault(); window.alert('Thank you for your feedback! This demo form is not connected to a backend yet.'); setSupportFeedback('') }}>
                  <textarea value={supportFeedback} onChange={(event) => setSupportFeedback(event.target.value)} placeholder="Tell us what you think..." required />
                  <button className="save-button" type="submit">Send Feedback</button>
                </form>
              </article>
            </div>
          </section>
        )}

        {activeTab === 'My Profile' && (
          <section className="applications-section profile-edit-section">
            <div className="section-header profile-edit-header">
              <div>
                <h2>My Profile</h2>
                <p>Manage your personal details for JobTrack.</p>
              </div>
            </div>
            <form
              onSubmit={(event) => {
                event.preventDefault()
                setProfile(profileDraft)
                localStorage.setItem('jobtrackProfile', JSON.stringify(profileDraft))
                setHasProfile(true)
                setActiveTab('Dashboard')
                window.alert('Profile saved successfully!')
              }}
              className="profile-edit-form"
            >
              <label className="profile-edit-field">Full Name
                <input value={profileDraft.name || ''} onChange={(event) => setProfileDraft({ ...profileDraft, name: event.target.value })} placeholder="Enter your name" required />
              </label>
              <label className="profile-edit-field">Email
                <input type="email" value={profileDraft.email || ''} onChange={(event) => setProfileDraft({ ...profileDraft, email: event.target.value })} placeholder="Enter your email" />
              </label>
              <label className="profile-edit-field">Phone Number
                <input type="tel" value={profileDraft.phone || ''} onChange={(event) => setProfileDraft({ ...profileDraft, phone: event.target.value })} placeholder="Enter your phone number" />
              </label>
              <label className="profile-edit-field">Location
                <input value={profileDraft.location || ''} onChange={(event) => setProfileDraft({ ...profileDraft, location: event.target.value })} placeholder="Enter your location" />
              </label>
              <div className="profile-edit-actions">
                <button type="submit" className="save-button">Save Profile</button>
                <button type="button" className="cancel-button" onClick={() => { setProfileDraft(profile); setActiveTab("Dashboard") }}>Cancel</button>
              </div>
            </form>
          </section>
        )}

        {showForm && (
          <div className="form-overlay" onClick={resetForm}>
            <div
              className="application-form"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="form-header">
                <h2>
                  {editingIndex !== null
                    ? 'Edit Job Application'
                    : 'Add Job Application'}
                </h2>

                <button
                  className="close-button"
                  type="button"
                  onClick={resetForm}
                >
                  ×
                </button>
              </div>

              <p className="form-description">
                Enter the details of your job application.
              </p>

              <form onSubmit={handleSubmit}>
                <label>Company Name</label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  placeholder="Enter company name"
                  required
                />

                <label>Job Role</label>
                <input
                  type="text"
                  name="role"
                  value={formData.role}
                  onChange={handleInputChange}
                  placeholder="Enter job role"
                  required
                />

                <label>Location</label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  placeholder="Enter job location"
                />

                <label>Application Date</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  required
                />

                <label>Application Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                >
                  <option value="Applied">Applied</option>
                  <option value="Assessment">Assessment</option>
                  <option value="Interview">Interview</option>
                  <option value="Rejected">Rejected</option>
                  <option value="Selected">Selected</option>
                </select>

                <label>Application Priority</label>
                <select
                  name="priority"
                  value={formData.priority || 'Medium'}
                  onChange={handleInputChange}
                >
                  <option value="High">High Priority</option>
                  <option value="Medium">Medium Priority</option>
                  <option value="Low">Low Priority</option>
                </select>

                <label>Job Link</label>
                <input
                  type="url"
                  name="link"
                  value={formData.link}
                  onChange={handleInputChange}
                  placeholder="https://example.com/job"
                />

                <div className="automatic-follow-up-card">
                  <div className="automatic-follow-up-icon" aria-hidden="true">📅</div>
                  <div className="automatic-follow-up-content">
                    <h3>Follow-up Reminder</h3>
                    <p>Automatically scheduled 7 days after the application date.</p>
                    {['Selected', 'Rejected'].includes(formData.status) ? (
                      <span className="automatic-follow-up-muted">No active follow-up for this status</span>
                    ) : formData.followUpCompleted ? (
                      <span className="automatic-follow-up-completed">✓ Follow-up completed</span>
                    ) : formData.date && getAutomaticFollowUpDate(formData.date) ? (
                      <div className="automatic-follow-up-date-row">
                        <span>Follow-up date</span>
                        <strong>{formatDate(getAutomaticFollowUpDate(formData.date))}</strong>
                      </div>
                    ) : (
                      <span className="automatic-follow-up-muted">Add an application date to schedule it</span>
                    )}
                  </div>
                </div>

                {formData.status === 'Interview' && (
                  <>
                    <hr />

                    <h3>Interview Details</h3>

                    <label>Interview Date</label>
                    <input
                      type="date"
                      name="interviewDate"
                      value={formData.interviewDate}
                      onChange={handleInputChange}
                    />

                    <label>Interview Time</label>
                    <input
                      type="time"
                      name="interviewTime"
                      value={formData.interviewTime}
                      onChange={handleInputChange}
                    />

                    <label>Interview Round</label>
                    <select
                      name="interviewRound"
                      value={formData.interviewRound}
                      onChange={handleInputChange}
                    >
                      <option value="">Select interview round</option>
                      <option value="HR">HR Interview</option>
                      <option value="Technical">Technical Interview</option>
                      <option value="Managerial">Managerial Interview</option>
                      <option value="Coding">Coding Round</option>
                      <option value="Final">Final Round</option>
                      <option value="Other">Other</option>
                    </select>

                    <label>Preparation Notes</label>
                    <textarea
                      name="interviewNotes"
                      value={formData.interviewNotes}
                      onChange={handleInputChange}
                      placeholder="Topics to prepare, questions, reminders..."
                      rows="4"
                    />
                  </>
                )}

                <hr className="activity-history-form-divider" />
                <h3>Activity History</h3>
                <p className="activity-form-hint">Add a new update to this application's history. Existing updates are saved and kept.</p>
                <label>Activity Type</label>
                <select value={activityTypeDraft} onChange={(event) => setActivityTypeDraft(event.target.value)}>
                  <option>Application Submitted</option>
                  <option>Recruiter Contacted</option>
                  <option>Phone Call Received</option>
                  <option>Assessment Completed</option>
                  <option>Interview Scheduled</option>
                  <option>Interview Completed</option>
                  <option>Follow-up Sent</option>
                  <option>Offer Received</option>
                  <option>Other Update</option>
                </select>
                <label>Activity Date</label>
                <input type="date" value={activityDateDraft} onChange={(event) => setActivityDateDraft(event.target.value)} />
                <label>Notes</label>
                <textarea value={activityNoteDraft} onChange={(event) => setActivityNoteDraft(event.target.value)} placeholder="Add details about this update..." rows="3" />

                <div className="form-buttons">
                  <button
                    type="button"
                    className="cancel-button"
                    onClick={resetForm}
                  >
                    Cancel
                  </button>

                  <button type="submit" className="save-button">
                    {editingIndex !== null
                      ? 'Update Application'
                      : 'Save Application'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default App
