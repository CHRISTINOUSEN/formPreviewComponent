import React from "react";
import { TextField, TextareaAutosize } from "@mui/material";

const Form = ({ jobDetails, setJobDetails }) => {

  return (
    <div className="form-box">

      <h2>Application Details</h2>
      <p>Enter your details below.</p>

      <h3>Personal Information</h3>

      <div className="input-group">
        <TextField
          label="Full Name"
          variant="standard"
          fullWidth
          value={jobDetails.fullName}
          onChange={(e) => setJobDetails({...jobDetails, fullName: e.target.value})}
        />
      </div>

      <div className="input-group">
        <TextField
          label="Email Address"
          variant="standard"
          fullWidth
          value={jobDetails.email}
          onChange={(e) => setJobDetails({...jobDetails, email: e.target.value})}
        />
      </div>

      <div className="input-group">
        <TextField
          label="Phone Number"
          variant="standard"
          fullWidth
          value={jobDetails.phone}
          onChange={(e) => setJobDetails({...jobDetails, phone: e.target.value})}
        />
      </div>

      <div className="input-group">
  <TextField
    label="Address"
    variant="standard"
    fullWidth
    multiline
    maxRows={4}
    value={jobDetails.address}
    onChange={(e) => setJobDetails({...jobDetails, address: e.target.value})}
  />
</div>
      <hr />

      <h3>Job Information</h3>

      <div className="input-group">
        <TextField
          label="Job Title"
          variant="standard"
          fullWidth
          value={jobDetails.jobTitle}
          onChange={(e) => setJobDetails({...jobDetails, jobTitle: e.target.value})}
        />
      </div>

      <div className="input-group">
        <TextField
          label="Education"
          variant="standard"
          fullWidth
          value={jobDetails.education}
          onChange={(e) => setJobDetails({...jobDetails, education: e.target.value})}
        />
      </div>

      <div className="input-group">
        <TextField
          label="Work Experience"
          variant="standard"
          fullWidth
          value={jobDetails.experience}
          onChange={(e) => setJobDetails({...jobDetails, experience: e.target.value})}
        />
      </div>

      <div className="input-group">
        <TextField
          label="Skills"
          variant="standard"
          fullWidth
          value={jobDetails.skills}
          onChange={(e) => setJobDetails({...jobDetails, skills: e.target.value})}
        />
      </div>

      <div className="input-group">
        <TextField
          label="Previous Company Name"
          variant="standard"
          fullWidth
          value={jobDetails.companyName}
          onChange={(e) => setJobDetails({...jobDetails, companyName: e.target.value})}
        />
      </div>

      <div className="input-group">
        <TextField
          label="Expected Salary"
          variant="standard"
          fullWidth
          value={jobDetails.expectedSalary}
          onChange={(e) => setJobDetails({...jobDetails, expectedSalary: e.target.value})}
        />
      </div>

      <div className="input-group">
        <TextField
          label="Portfolio Link"
          variant="standard"
          fullWidth
          value={jobDetails.portfolio}
          onChange={(e) => setJobDetails({...jobDetails, portfolio: e.target.value})}
        />
      </div>

      <div className="input-group">
  <TextField
    label="Address"
    variant="standard"
    fullWidth
    multiline
    maxRows={4}
    value={jobDetails.address}
    onChange={(e) => setJobDetails({...jobDetails, address: e.target.value})}
  />
</div>

    </div>
  );
};

export default Form;