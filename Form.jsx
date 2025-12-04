import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import '../App.css'

function Form({ resumeData, updateResumeData }) {
  const navigate = useNavigate()

  const [contactFormData, setContactFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const [resumeFormData, setResumeFormData] = useState({
    name: resumeData.name,
    age: resumeData.age,
    department: resumeData.department,
    email: resumeData.email,
    address: resumeData.address,
    degree: resumeData.education[0]?.degree || '',
    college: resumeData.education[0]?.college || '',
    year: resumeData.education[0]?.year || '',
    skills: resumeData.skills.join(', ')
  })

  useEffect(() => {
    setResumeFormData({
      name: resumeData.name,
      age: resumeData.age,
      department: resumeData.department,
      email: resumeData.email,
      address: resumeData.address,
      degree: resumeData.education[0]?.degree || '',
      college: resumeData.education[0]?.college || '',
      year: resumeData.education[0]?.year || '',
      skills: resumeData.skills.join(', ')
    })
  }, [resumeData])

  const handleContactChange = (e) => {
    setContactFormData({
      ...contactFormData,
      [e.target.name]: e.target.value
    })
  }

  const handleResumeChange = (e) => {
    setResumeFormData({
      ...resumeFormData,
      [e.target.name]: e.target.value
    })
  }

  const handleContactSubmit = (e) => {
    e.preventDefault()
    alert('Thank you for your message! I will get back to you soon.')
    setContactFormData({ name: '', email: '', message: '' })
  }

  const handleResumeSubmit = (e) => {
    e.preventDefault()
    const newResumeData = {
      name: resumeFormData.name,
      age: parseInt(resumeFormData.age),
      department: resumeFormData.department,
      email: resumeFormData.email,
      address: resumeFormData.address,
      education: [
        {
          degree: resumeFormData.degree,
          college: resumeFormData.college,
          year: resumeFormData.year
        }
      ],
      skills: resumeFormData.skills.split(',').map(skill => skill.trim())
    }
    updateResumeData(newResumeData)
    alert('Resume data updated successfully!')
    navigate('/')
  }

  return (
    <div className="app">
      <div className="form-container">
        <h1>Edit Resume</h1>
        <form onSubmit={handleResumeSubmit} className="contact-form">
          <div className="form-group">
            <label htmlFor="resume-name">Name:</label>
            <input
              type="text"
              id="resume-name"
              name="name"
              value={resumeFormData.name}
              onChange={handleResumeChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="age">Age:</label>
            <input
              type="number"
              id="age"
              name="age"
              value={resumeFormData.age}
              onChange={handleResumeChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="department">Department:</label>
            <input
              type="text"
              id="department"
              name="department"
              value={resumeFormData.department}
              onChange={handleResumeChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="resume-email">Email:</label>
            <input
              type="email"
              id="resume-email"
              name="email"
              value={resumeFormData.email}
              onChange={handleResumeChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="address">Address:</label>
            <input
              type="text"
              id="address"
              name="address"
              value={resumeFormData.address}
              onChange={handleResumeChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="degree">Degree:</label>
            <input
              type="text"
              id="degree"
              name="degree"
              value={resumeFormData.degree}
              onChange={handleResumeChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="college">College:</label>
            <input
              type="text"
              id="college"
              name="college"
              value={resumeFormData.college}
              onChange={handleResumeChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="year">Year:</label>
            <input
              type="text"
              id="year"
              name="year"
              value={resumeFormData.year}
              onChange={handleResumeChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="skills">Skills (comma-separated):</label>
            <input
              type="text"
              id="skills"
              name="skills"
              value={resumeFormData.skills}
              onChange={handleResumeChange}
              required
            />
          </div>
          <button type="submit" className="submit-btn">Update Resume</button>
        </form>
      </div>
    </div>
  )
}

export default Form
