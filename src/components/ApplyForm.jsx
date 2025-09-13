import React, { useState } from 'react'
import { useEffect } from 'react';
import { useParams } from 'react-router-dom'


export default function ApplyForm() {

    const { JobId } = useParams();

    const jobs = [
        { id: 1, title: "Frontend Developer", department: "Development", location: "Remote", description: "Build React apps...", requirements: ["JS & React", "REST APIs", "Teamwork"] },
        {
            id: 2, title: "UI/UX Designer", department: "Design", location: "Remote", description: "Design UI/UX...", requirements: ["Figma", "Creativity", "Teamwork"]
        },
        {
            id: 3, title: "Backend Developer", department: 'Development', location: 'Hyderabad', description: "Frontend Devloper", requirements: ["Strong knowledge of HTML, CSS, and JavaScript",
                " React.js and state management", " REST APIs and asynchronous requests", " responsive and mobile-first design",]
        },
        {
            id: 4, title: "Product Manager", department: 'Management', location: 'Remote', description: "Backend Developer", requirements: ["Experience in product management or related field",
                "Strong understanding of product lifecycle and agile methodologies",
                "Ability to translate business needs into technical requirements",
                "Excellent communication and leadership skills",]
        },
        {
            id: 5, title: "Fullstack Developer", department: 'Management', location: 'Hyderabad', description: "Product Manager", requirements: ["Strong knowledge of JavaScript, HTML, CSS",
                "Experience with React.js or another frontend framework",
                "Experience with Node.js, Express, or another backend framework",
                "Understanding of RESTful APIs and database design (SQL/NoSQL)",]
        },


    ]

    const selectedJob = jobs.find(jobs => jobs.id === parseInt(JobId)) || {};

    const [fields, setFields] = useState([
        { name: "fullname", label: "Full Name", type: 'text', required: true },
        { name: "email", label: "Email", type: 'email', required: true },
        { name: "phone", label: "Phone", type: 'number', required: true },
        { name: "portfolio", label: "portfolio / website", type: 'url', required: false },
        { name: "resume", label: "Resume", type: 'file', required: false },
        { name: "coverLetter", label: "Cover Letter", type: "textarea", required: true },
        { name: "location", label: "Preferred Location", type: "select", options: ["Hyderabad", "Remote"], required: true },
        { name: "noticePeriod", label: "Notice Period", type: "select", options: ["Immediate", "15 days", "30 days", "60 days"], required: true },

    ])

    const [values, setValue] = useState({})
    const [successMsg, setSuccessMsg] = useState('')

    const handleChange = (e) => {
        const { name, value, files, type } = e.target;
        setValue(prev => ({
            ...prev,
            [name]: type === 'file' ? files[0] : value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form values", values);

        let message = "Form submitted successfully!\n\n";
        for (let key in values) {
            if (values[key] instanceof File) {
                message += `${key}: ${values[key].name}\n`; // show file name
            } else {
                message += `${key}: ${values[key]}\n`;
            }
        }

        // Show Submit message
        setSuccessMsg(`Form submitted successfully for ${values.fullname || "applicant"} to the ${selectedJob.title || "selected"} post!`);

        localStorage.setItem("applyFormData", JSON.stringify(values));
        //reset form after submit
        setValue({});
    }

    useEffect(() => {
        if (successMsg) {
            const timer = setTimeout(() => setSuccessMsg(""), 10000);
            return () => clearTimeout(timer);
        }
    }, [successMsg]);

    useEffect(() => {
        const savedData = localStorage.getItem("applyFormData");
        if (savedData) {
            setValue(JSON.parse(savedData));
        }
    }, []);


    return (
        <div className="ps-5 pe-5 mt-5 pt-5 bg-light">
            <div className="row">
                {/* Left Column - Application Form */}
                <div className="col-md-6">
                    <div className="card p-4 shadow-sm">
                        <form onSubmit={handleSubmit}>
                            {fields.map(field => (
                                <div className="mb-3" key={field.name}>
                                    <label className="form-label">
                                        {field.label}{field.required && "*"}
                                    </label>
                                    {field.type === "textarea" ? (
                                        <textarea
                                            className="form-control"
                                            name={field.name}
                                            required={field.required}
                                            value={values[field.name] || ""}
                                            onChange={handleChange}
                                        />
                                    ) : field.type === "select" ? (
                                        <select
                                            className="form-select"
                                            name={field.name}
                                            required={field.required}
                                            value={values[field.name] || ""}
                                            onChange={handleChange}
                                        >
                                            {field.options.map(opt => (
                                                <option key={opt}>{opt}</option>
                                            ))}
                                        </select>
                                    ) : (
                                        <input
                                            type={field.type}
                                            className="form-control"
                                            name={field.name}
                                            required={field.required}
                                            value={field.type === "file" ? undefined : values[field.name] || ""}
                                            onChange={handleChange}
                                        />
                                    )}
                                </div>
                            ))}
                            <button className="btn btn-primary w-100" type="submit">
                                Submit
                            </button>
                        </form>
                    </div>
                </div>


                {/* Right Column - Job Description */}
                <div className=" description col-md-6">
                    <div className="card p-4 shadow-sm">
                        <h2 className='mb-4'>{selectedJob.title}</h2>
                        <p className='mb-4'><strong>Department:</strong> {selectedJob.department}</p>
                        <p className='mb-4'><strong>Location:</strong> {selectedJob.location}</p>

                        <h5 className='mb-4'>Job Description:</h5>
                        <p>{selectedJob.description}</p>

                        <h6 className='mb-4'>Requirements:</h6>
                        <ul>
                            {selectedJob.requirements?.map((req, index) => (
                                <li key={index}>{req}</li>
                            )) || <li>No requirements listed.</li>}
                        </ul>
                    </div>
                </div>
                {successMsg && (
                    <div className='alert alert-success mt-3 d-flex justify-content-center' role='alert'>
                        {successMsg}
                    </div>
                )}
            </div>
        </div>
    )
}
