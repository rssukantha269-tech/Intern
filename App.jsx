import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import Navigation from './components/Navigation'
import Home from './components/Home'
import AboutMe from './components/AboutMe'
import Form from './components/Form'
import './App.css'

function App() {
  const [resumeData, setResumeData] = useState({
    name: 'Sukantha',
    age: 20,
    department: 'Information Technology',
    email: 'rssukantha269@gmail.com',
    address: 'South Street',
    education: [
      { degree: 'Bacherlor of Technology', college: 'National Engineering College', year: '2023-2027' }
    ],
    skills: ['JavaScript', 'React', 'Node.js', 'HTML', 'CSS']
  })

  const updateResumeData = (newData) => {
    setResumeData(newData)
  }

  return (
    <Router>
      <Navigation />
      <Routes>
        <Route path="/" element={<Home resumeData={resumeData} updateResumeData={updateResumeData} />} />
        <Route path="/about" element={<AboutMe />} />
        <Route path="/contact" element={<Form resumeData={resumeData} updateResumeData={updateResumeData} />} />
      </Routes>
    </Router>
  )
}

export default App
