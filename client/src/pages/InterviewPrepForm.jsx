import { useState, useEffect } from "react";
import { Navigate, useNavigate } from "react-router";
import { useAuth } from "../store/auth";
import "./css/InterviewPrepForm.css"

export function InterviewPrepForm ({ onSubmit, isLoggedIn }) {

  // useEffect(()=>{
  //   if(!isLoggedIn){
  //     navigate("/login")
  //   }
  // })
  const navigate = useNavigate()
  const {URL, tokenBearer} = useAuth();
  const [formData, setFormData] = useState({
    role: '',
    experience: '',
    skills: '',
    interviewType: [],
    industry: '',
    jobDescription: '',
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (type === 'checkbox') {
      setFormData((prev) => ({
        ...prev,
        interviewType: checked
          ? [...prev.interviewType, value]
          : prev.interviewType.filter((v) => v !== value),
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const insightsData = {
      role: formData.role,
      experience: formData.experience,
      skills: formData.skills,
      interviewType: formData.interviewType,
      industry: formData.industry,
      jobDescription: formData.jobDescription
    };

    const response = await fetch(`${URL}/public/insights/save`, {
      method: "POST",
      headers: {
        "Authorization": tokenBearer,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(insightsData)
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || `Error: ${response.status}`);
    }
    
    // Handle text response instead of JSON
    const result = await response.text();
    console.log("Success:", result);
    onSubmit?.(result);
    navigate('/mock')
  } catch (error) {
    console.error("Error saving insights:", error);
    // Add user feedback here (e.g., toast notification)
  }
};

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto p-4 shadow rounded bg-white space-y-6">
      <h2 className="text-2xl font-bold">Interview Preparation Form</h2>

      <div>
        <label className="block font-semibold">1. Role You're Preparing For</label>
        <input
          type="text"
          name="role"
          value={formData.role}
          onChange={handleChange}
          className="border p-2 w-full"
          placeholder="e.g., Frontend Developer"
          required
        />
      </div>

      <div>
        <label className="block font-semibold">2. Experience Level</label>
        <select name="experience" value={formData.experience} onChange={handleChange} className="border p-2 w-full" required>
          <option value="">Select</option>
          <option value="fresher">Fresher / Student</option>
          <option value="0-1">0–1 year</option>
          <option value="1-3">1–3 years</option>
          <option value="3-5">3–5 years</option>
          <option value="5+">5+ years</option>
        </select>
      </div>

      <div>
        <label className="block font-semibold">3. Skills / Technologies</label>
        <input
          type="text"
          name="skills"
          value={formData.skills}
          onChange={handleChange}
          className="border p-2 w-full"
          placeholder="e.g., JavaScript, React, DSA"
          required
        />
      </div>

      <div>
        <label className="block font-semibold">4. Interview Type</label>
        <div className="space-y-1">
          {['HR / Behavioral', 'Technical (DSA)', 'System Design', 'MCQs', 'Case Study', 'Managerial'].map((type) => (
            <label key={type} className="block">
              <input
                type="checkbox"
                name="interviewType"
                value={type}
                checked={formData.interviewType.includes(type)}
                onChange={handleChange}
                className="mr-2"
              />
              {type}
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="block font-semibold">5. Target Industry / Companies</label>
        <input
          type="text"
          name="industry"
          value={formData.industry}
          onChange={handleChange}
          className="border p-2 w-full"
          placeholder="e.g., FAANG, Startups"
        />
      </div>

      <div>
        <label className="block font-semibold">6. Paste Job Description (optional)</label>
        <textarea
          name="jobDescription"
          value={formData.jobDescription}
          onChange={handleChange}
          className="border p-2 w-full"
          rows="4"
          placeholder="Paste job description here..."
        />
      </div>

      <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
        Generate Mock Interview
      </button>
    </form>
  );
};
