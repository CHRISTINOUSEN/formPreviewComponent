import React, { useState } from "react";
import Form from "./components/Form";
import Preview from "./components/Preview";
import "./App.css";

function App() {

  const [jobDetails, setJobDetails] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    jobTitle: "",
    education: "",
    experience: "",
    skills: "",
    companyName: "",
    expectedSalary: "",
    portfolio: "",
    aboutYourself: ""
  });

  return (
    <div className="container">

      <h1>Job Application Form</h1>
      <p className="heading-text">Fill in your details to apply for a job.</p>

      <div className="content">

        <Form jobDetails={jobDetails} setJobDetails={setJobDetails} />

        <Preview jobDetails={jobDetails} />

      </div>

    </div>
  );
}

export default App;