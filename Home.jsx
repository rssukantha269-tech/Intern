import '../App.css'

function Home({ resumeData }) {
  return (
    <div className="app">
      <div className="resume">
        <header className="resume-header">
          <h1>{resumeData.name}</h1>
          <p>{resumeData.department}</p>
        </header>
        <section className="resume-section">
          <h2>Contact Information</h2>
          <p><strong>Email:</strong> {resumeData.email}</p>
          <p><strong>Address:</strong> {resumeData.address}</p>
          <p><strong>Age:</strong> {resumeData.age}</p>
        </section>
        <section className="resume-section">
          <h2>Education</h2>
          {resumeData.education.map((edu, index) => (
            <div key={index} className="education-item">
              <h3>{edu.degree}</h3>
              <p>{edu.college} - {edu.year}</p>
            </div>
          ))}
        </section>
        <section className="resume-section">
          <h2>Skills</h2>
          <ul className="skills-list">
            {resumeData.skills.map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}

export default Home
