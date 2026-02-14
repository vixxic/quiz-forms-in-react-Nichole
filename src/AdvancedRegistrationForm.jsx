import { useState } from "react";
import "./AdvanceRegistrationForm.css";
function AdvancedRegistrationForm() {
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    age: "",
    password: "",
    confirmPassword: "",
    gender: "",
    role: "",
    studentId: "",
    terms: false,
  });
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => {
      const updated = {
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      };
      return updated;
    });
  };
  const validate = () => {
    const newErrors = {};
    if (formData.fullname.trim().length < 3) {
      newErrors.fullname =
        "Error: Full name is required and must be at least 3 characters";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Error: Email is required";
    } else if (!formData.email.includes("@")) {
      newErrors.email = "Error: A valid email is required";
    }
    if (!formData.age) {
      newErrors.age = "Error: Age is required";
    } else if (Number(formData.age) < 19) {
      newErrors.age = "Error: Age must be greater than 18.";
    }
    if (formData.password.length < 6) {
      newErrors.password = "Error: Password must be at least 6 characters";
    }
    if (formData.confirmPassword.trim().length === 0) {
      newErrors.confirmPassword = "Error: Please confirm your password";
    } else if (formData.confirmPassword !== formData.password) {
      newErrors.confirmPassword = "Error: Password must match";
    }
    {
      !formData.gender && (newErrors.gender = "Error: Please select a gender");
    }
    {
      !formData.role && (newErrors.role = "Error: Please select a role");
    }
    if (formData.role === "Student") {
      if (formData.studentId.trim().length === 0) {
        newErrors.studentId = "Error: Student ID is required";
      }
    }
    {
      !formData.terms && (newErrors.terms = "Error: You must accept the terms");
    }
    return newErrors;
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();

    if (Object.keys(newErrors).length === 0) {
      setSubmittedData(formData);

      setFormData({
        fullname: "",
        email: "",
        age: "",
        password: "",
        confirmPassword: "",
        gender: "",
        role: "",
        studentId: "",
        terms: false,
      });

      setErrors({});
    }
  };
  const [showTerms, setShowTerms] = useState(false);

  const isFormValid = () => {
    const {
      fullname,
      email,
      age,
      password,
      confirmPassword,
      gender,
      role,
      studentId,
      terms,
    } = formData;

    if (
      fullname.trim() &&
      email.trim() &&
      age &&
      password &&
      confirmPassword &&
      gender &&
      role &&
      terms
    ) {
      if (role === "Student") {
        return studentId.trim() !== "";
      }
      return true;
    }
    return false;
  };

  const getPasswordStrength = () => {
    if (formData.password.length === 0) return "";
    if (formData.password.length < 6) return "Weak";
    if (formData.password.length < 8) return "Medium";
    return "Strong";
  };

  return (
    <div className="form-outer">
      <h2>Registration Form</h2> <hr />
      <form onSubmit={handleSubmit} noValidate>
        {/* Basic info */}
        <div className="title" style={{ backgroundColor: "#eaf1f6" }}>
          <p>Basic Info</p>
        </div>
        <div className="basic-info padding">
          <label htmlFor="name">Full Name</label>
          <input
            id="name"
            name="fullname"
            type="text"
            value={formData.fullname}
            onChange={handleChange}
          />
          {errors.fullname ? <p className="error">{errors.fullname}</p> : null}
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email ? <p className="error">{errors.email}</p> : null}
          <label htmlFor="age">Age</label>
          <input
            id="age"
            name="age"
            type="number"
            value={formData.age}
            onChange={handleChange}
          />
          {errors.age ? <p className="error">{errors.age}</p> : null}
        </div>
        {/* account info */}
        <div className="account-info">
          <div className="title" style={{ backgroundColor: "#e6f1ea" }}>
            Account Info
          </div>
          <div className="padding dg">
            {/* password */}
            <div className="display">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
              />
              {errors.password ? (
                <p className="error">{errors.password}</p>
              ) : null}

              <p>Password Strength: {getPasswordStrength()}</p>
            </div>
            {/* comfirm */}
            <div className="display">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
              {errors.confirmPassword ? (
                <p className="error">{errors.confirmPassword}</p>
              ) : null}
            </div>
          </div>
        </div>
        {/* Profile Info */}
        <div className="profile-info">
          <div className="title" style={{ backgroundColor: "#faf0de" }}>
            <p>Profile Info</p>
          </div>
          <div className="padding dg">
            {/* gender */}
            <div>
              <p>Gender</p>
              <input
                type="radio"
                name="gender"
                value="Male"
                id="male"
                checked={formData.gender === "Male"}
                onChange={handleChange}
              ></input>
              <label htmlFor="male">Male</label>
              <input
                type="radio"
                name="gender"
                value="Female"
                id="female"
                checked={formData.gender === "Female"}
                onChange={handleChange}
              ></input>
              <label htmlFor="female">Female</label>
            </div>
            {errors.gender ? <p className="error">{errors.gender}</p> : null}

            {/* role */}

            <div className="display">
              <div>Role</div>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="role"
              >
                <option value="">-- Select Role --</option>
                <option value={"Student"}>Student</option>
                <option value={"Teacher"}>Teacher</option>
              </select>
              {formData.role === "Student" && (
                <input
                  type="text"
                  name="studentId"
                  value={formData.studentId}
                  onChange={handleChange}
                  placeholder="Student ID"
                />
              )}
            </div>
            {errors.studentId ? <p>{errors.studentId}</p> : null}
            {errors.role ? <p className="error">{errors.role}</p> : null}
          </div>
        </div>

        {/* terms */}
        <div className="Terms">
          <div>
            <p className="title" style={{ backgroundColor: "#f0e8f3" }}>
              Terms
            </p>
          </div>
          <div className="padding">
            <input
              type="checkbox"
              name="terms"
              checked={formData.terms}
              onChange={handleChange}
            />
            <label>
              <a style={{ fontSize: "0.9em", color: "#696868" }}>
                I agree to the
              </a>{" "}
              <a
                onClick={() => {
                  setShowTerms(!showTerms);
                }}
                style={{ textDecoration: "underline" }}
              >
                Terms and Conditions
              </a>
            </label>
          </div>
          {showTerms && <p className="padding">...blablabla</p>}
        </div>
        {errors.terms ? <p className="error">{errors.terms}</p> : null}
        <div className="sub-btn-con">
          <button
            type="submit"
            disabled={!isFormValid()}
            className="submit-btn"
          >
            Submit
          </button>
        </div>
      </form>
      {/* summary */}
      <div>
        <div
          className="title"
          style={{ backgroundColor: "#e8f0ed", borderRadius: "5px 5px 0 0" }}
        >
          <p>Registration Summary</p>
        </div>
        {submittedData && (
          <div
            className="padding"
            style={{
              border: "grey solid 1px",
              borderRadius: "0 0 5px 5px",
              borderTop: "none",
            }}
          >
            <p>Full Name: {submittedData.fullname}</p>
            <p>Email: {submittedData.email}</p>
            <p>Age: {submittedData.age}</p>
            <p>Gender: {submittedData.gender}</p>
            <p>Role: {submittedData.role}</p>
            {submittedData.role === "Student" && (
              <p>Student ID: {submittedData.studentId}</p>
            )}
            <p>Accepted Terms: {submittedData.terms ? "Yes" : "No"}</p>
          </div>
        )}
      </div>
    </div>
  );
}
export default AdvancedRegistrationForm;
