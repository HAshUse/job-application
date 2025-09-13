import React from 'react'
import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Career() {

  const [jobs, setJobs] = useState([
    { id: 1, Title: "Frontend Devloper", department: 'Development', location: 'Remote', level: "intern" },
    { id: 2, Title: "UI/UX Designer", department: 'Design', location: 'Remote', level: "Mid" },
    { id: 3, Title: "Backend Developer", department: 'Development', location: 'Hyderabad', level: "intern" },
    { id: 4, Title: "Product Manager", department: 'Management', location: 'Remote', level: "senior" },
    { id: 5, Title: "Fullstack Developer", department: 'Development', location: 'Hyderabad', level: "senior" },
  ])

  const [locationFilter, setLocationFilter] = useState("All");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [levelFilter, setLevelFilter] = useState("All");

  return (
    <>
      <div className='hero2 mt-4 pt-5'>
        <div className='explore'>
          <h1>Explore Careers</h1>
          <p>Shape the future with us </p>
        </div>
        <div className='container mt-5 '>
          <div className="d-flex justify-content-center gap-3 mb-4">
            <select className="form-select w-auto" value={locationFilter} onChange={e => setLocationFilter(e.target.value)}>
              <option value="All">All Locations</option>
              <option value="Remote">Remote</option>
              <option value="Hyderabad">Hyderabad</option>
            </select>
            <select className="form-select w-auto" value={departmentFilter} onChange={e => setDepartmentFilter(e.target.value)}>
              <option value="All">All Departments</option>
              <option value="Development">Development</option>
              <option value="Design">Design</option>
              <option value="Management">Management</option>
            </select>
            <select className="form-select w-auto" value={departmentFilter} onChange={e => setDepartmentFilter(e.target.value)}>
              <option value="All">Level</option>
              <option value="Development">intern</option>
              <option value="Design">Mid</option>
              <option value="Management">Senior</option>
            </select>
          </div>
          <div className='row g-4'>
            {jobs
              .filter(job => (locationFilter === "All" || job.location === locationFilter))
              .filter(job => (departmentFilter === "All" || job.department === departmentFilter))
              .map((card) => (
                <div className="col-sm-6 col-md-6 d-flex justify-content-center" key={card.id}>
                  <div className="card cards h-100 text-center p-3 shadow-sm pd-5" style={{ maxWidth: "450px", width: "100%" }}>
                    <h2>{card.Title}</h2>
                    <p><strong>Department: </strong>{card.department}</p>
                    <p><strong>Location: </strong>{card.location}</p>
                    <p><strong>Level: </strong>{card.level}</p>
                    <Link to={`/apply/${card.id}`} className="btn btn-success mt-2">
                      Apply Now
                    </Link>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </>
  )
}