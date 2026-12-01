import React from "react";

const Preview = ({ jobDetails }) => {

  return (
    <div className="preview-box">

      <h2>Application Preview</h2>

      <h3>Personal Information</h3>

      <div className="preview-item">
        <label>Full Name</label>
        <p>{jobDetails.fullName || "Full Name"}</p>
      </div>

      <div className="preview-item">
        <label>Email Address</label>
        <p>{jobDetails.email || "Email Address"}</p>
      </div>

      <div className="preview-item">
        <label>Phone Number</label>
        <p>{jobDetails.phone || "Phone Number"}</p>
      </div>

      <div className="preview-item">
        <label>Address</label>
        <p>{jobDetails.address || "Address"}</p>
      </div>

      <hr />

      <h3>Job Information</h3>

      <div className="preview-item">
        <label>Job Title</label>
        <p>{jobDetails.jobTitle || "Job Title"}</p>
      </div>

      <div className="preview-item">
        <label>Education</label>
        <p>{jobDetails.education || "Education"}</p>
      </div>

      <div className="preview-item">
        <label>Work Experience</label>
        <p>{jobDetails.experience || "Work Experience"}</p>
      </div>

      <div className="preview-item">
        <label>Skills</label>
        <p>{jobDetails.skills || "Skills"}</p>
      </div>

      <div className="preview-item">
        <label>Previous Company Name</label>
        <p>{jobDetails.companyName || "Company Name"}</p>
      </div>

      <div className="preview-item">
        <label>Expected Salary</label>
        <p>{jobDetails.expectedSalary || "Expected Salary"}</p>
      </div>

      <div className="preview-item">
        <label>Portfolio Link</label>
        <p>{jobDetails.portfolio || "Portfolio Link"}</p>
      </div>

      <div className="preview-item">
        <label>About Yourself</label>
        <p>{jobDetails.aboutYourself || "About Yourself"}</p>
      </div>

    </div>
  );
};

export default Preview;