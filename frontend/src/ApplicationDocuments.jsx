
import { useEffect, useState } from 'react'
import './assets/ApplicationDocuments.css'

const DB_NAME = 'JobTrackDocuments'
const STORE_NAME = 'documents'

function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1)

    request.onupgradeneeded = (event) => {
      const database = event.target.result

      if (!database.objectStoreNames.contains(STORE_NAME)) {
        database.createObjectStore(STORE_NAME, {
          keyPath: 'id',
        })
      }
    }

    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

async function saveDocument(documentData) {
  const database = await openDatabase()

  return new Promise((resolve, reject) => {
    const transaction = database.transaction(STORE_NAME, 'readwrite')
    const store = transaction.objectStore(STORE_NAME)

    store.put(documentData)

    transaction.oncomplete = () => {
      database.close()
      resolve()
    }

    transaction.onerror = () => {
      database.close()
      reject(transaction.error)
    }
  })
}

async function getDocuments(applicationId) {
  const database = await openDatabase()

  return new Promise((resolve, reject) => {
    const transaction = database.transaction(STORE_NAME, 'readonly')
    const store = transaction.objectStore(STORE_NAME)
    const request = store.getAll()

    request.onsuccess = () => {
      const documents = request.result.filter(
        (document) => document.applicationId === applicationId
      )

      database.close()
      resolve(documents)
    }

    request.onerror = () => {
      database.close()
      reject(request.error)
    }
  })
}

async function deleteDocument(documentId) {
  const database = await openDatabase()

  return new Promise((resolve, reject) => {
    const transaction = database.transaction(STORE_NAME, 'readwrite')
    const store = transaction.objectStore(STORE_NAME)

    store.delete(documentId)

    transaction.oncomplete = () => {
      database.close()
      resolve()
    }

    transaction.onerror = () => {
      database.close()
      reject(transaction.error)
    }
  })
}

function formatFileSize(size) {
  if (size < 1024) {
    return `${size} B`
  }

  if (size < 1024 * 1024) {
    return `${(size / 1024).toFixed(2)} KB`
  }

  return `${(size / (1024 * 1024)).toFixed(2)} MB`
}

function formatUploadDate(date) {
  return new Date(date).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

function ApplicationDocuments({ applicationId }) {
  const [documents, setDocuments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [uploading, setUploading] = useState(false)

  async function loadDocuments() {
    try {
      setLoading(true)

      const savedDocuments = await getDocuments(applicationId)

      setDocuments(savedDocuments)
      setError('')
    } catch (err) {
      console.error('Error loading documents:', err)
      setError('Unable to load documents.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (applicationId) {
      loadDocuments()
    }
  }, [applicationId])

  async function handleFileUpload(event) {
    const files = Array.from(event.target.files || [])

    if (files.length === 0) return

    try {
      setUploading(true)
      setError('')

      for (const file of files) {
        const documentData = {
          id: `${Date.now()}-${Math.random()}`,
          applicationId,
          name: file.name,
          type: file.type,
          size: file.size,
          uploadedAt: new Date().toISOString(),
          file: file,
        }

        await saveDocument(documentData)
      }

      await loadDocuments()
    } catch (err) {
      console.error('Error uploading documents:', err)
      setError('Unable to upload documents. Please try again.')
    } finally {
      setUploading(false)
      event.target.value = ''
    }
  }

  function handleDownload(documentData) {
    const fileURL = URL.createObjectURL(documentData.file)

    const link = document.createElement('a')
    link.href = fileURL
    link.download = documentData.name

    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    URL.revokeObjectURL(fileURL)
  }

  async function handleDelete(documentId) {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this document?'
    )

    if (!confirmDelete) return

    try {
      await deleteDocument(documentId)
      await loadDocuments()
    } catch (err) {
      console.error('Error deleting documents:', err)
      setError('Unable to delete document.')
    }
  }

  return (
    <div className="application-documents">
      <div className="documents-header">
        <div>
          <h3>Application Documents</h3>
          <p>
            Store resumes, cover letters, certificates, and other files
            submitted for this application.
          </p>
        </div>
      </div>

      <div className="documents-upload-area">
        <label className="documents-upload-button">
          {uploading ? 'Uploading...' : '+ Upload Documents'}

          <input
            type="file"
            multiple
            onChange={handleFileUpload}
            disabled={uploading}
            hidden
          />
        </label>

        <span className="documents-upload-hint">
          Upload PDF, DOC, DOCX, images, or other files
        </span>
      </div>

      {error && (
        <div className="documents-error">
          {error}
        </div>
      )}

      {loading ? (
        <p className="documents-loading">Loading documents...</p>
      ) : documents.length === 0 ? (
        <div className="documents-empty">
          <div className="documents-empty-icon">📁</div>
          <p>No documents uploaded yet.</p>
          <span>
            Upload the resume or documents you submitted to this company.
          </span>
        </div>
      ) : (
        <div className="documents-list">
          {documents
            .sort(
              (a, b) =>
                new Date(b.uploadedAt) - new Date(a.uploadedAt)
            )
            .map((documentData) => (
              <div
                className="document-card"
                key={documentData.id}
              >
                <div className="document-icon">
                  📄
                </div>

                <div className="document-info">
                  <strong
                    title={documentData.name}
                    style={{
                      color: '#111827',
                      opacity: 1,
                      visibility: 'visible',
                      display: 'block',
                      fontWeight: 700,
                      WebkitTextFillColor: '#111827',
                    }}
                  >
                    {documentData.name}
                  </strong>

                  <div className="document-meta">
                    <span>{formatFileSize(documentData.size)}</span>
                    <span>•</span>
                    <span>
                      Uploaded {formatUploadDate(documentData.uploadedAt)}
                    </span>
                  </div>
                </div>

                <div className="document-actions">
                  <button
                    type="button"
                    className="document-download-button"
                    onClick={() => handleDownload(documentData)}
                  >
                    Download
                  </button>

                  <button
                    type="button"
                    className="document-delete-button"
                    onClick={() => handleDelete(documentData.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
        </div>
      )}
    </div>
  )
}

export default ApplicationDocuments
