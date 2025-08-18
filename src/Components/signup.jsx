import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './signup.css'
import logo from '../assets/designwithdesigners-3 1.png'
import { useState } from 'react';
import { useNavigate } from "react-router-dom";

export default function Signup(){

  const navigate = useNavigate(); // ✅ must be here, not inside handleSubmit

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Validation function
  const validate = () => {
    let newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.confirmPassword !== formData.password) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    return newErrors;
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      // ✅ All good, redirect to OTP page
      navigate("/verify");
    }
  };

  return (
    <>
      <div className="container vh-100 d-flex align-items-center justify-content-center">
        <div className="row w-100 shadow-lg rounded overflow-hidden">
          
          {/* Left side with logo */}
          <div className="col-md-5 d-flex align-items-center justify-content-center bg-dark p-4">
            <img
              src={logo}
              alt="ProIntern Logo"
              className="img-fluid"
              style={{ maxWidth: "250px" }}
            />
          </div>

          {/* Right side form */}
          <div className="col-md-7 p-5">
            <h4 className="text-center fw-bold mb-4">Create An Account</h4>
            
            <form onSubmit={handleSubmit}>
              {/* Name */}
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`form-control inputs ${errors.name ? "is-invalid" : ""}`} 
                  placeholder="Enter your name" 
                />
                {errors.name && <div className="invalid-feedback">{errors.name}</div>}
              </div>

              {/* Email */}
              <div className="mb-3">
                <label className="form-label">Email Address</label>
                <div className="input-group">
                  <span className="input-group-text">
                    <i className="bi bi-envelope-fill"></i>
                  </span>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`form-control inputs ${errors.email ? "is-invalid" : ""}`} 
                    placeholder="Enter your email" 
                  />
                  {errors.email && <div className="invalid-feedback d-block">{errors.email}</div>}
                </div>
              </div>

              {/* Password */}
              <div className="mb-3">
                <label className="form-label">Password</label>
                <div className="input-group">
                  <input 
                    type={showPassword ? "text" : "password"} 
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className={`form-control inputs ${errors.password ? "is-invalid" : ""}`} 
                    placeholder="Enter password" 
                  />
                  <span 
                    className="input-group-text" 
                    style={{cursor:"pointer"}} 
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    <i className={showPassword ? "bi bi-eye" : "bi bi-eye-slash"}></i>
                  </span>
                  {errors.password && <div className="invalid-feedback d-block">{errors.password}</div>}
                </div>
              </div>

              {/* Confirm Password */}
              <div className="mb-4">
                <label className="form-label">Confirm Password</label>
                <div className="input-group">
                  <input 
                    type={showConfirmPassword ? "text" : "password"} 
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className={`form-control inputs ${errors.confirmPassword ? "is-invalid" : ""}`} 
                    placeholder="Confirm password" 
                  />
                  <span 
                    className="input-group-text" 
                    style={{cursor:"pointer"}} 
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    <i className={showConfirmPassword ? "bi bi-eye" : "bi bi-eye-slash"}></i>
                  </span>
                  {errors.confirmPassword && <div className="invalid-feedback d-block">{errors.confirmPassword}</div>}
                </div>
              </div>

              {/* Submit Button */}
              <button type="submit" className="btn btn-warning w-100 fw-bold">
                SIGN UP
              </button>

              <p className="text-center mt-3">
                Have an account already?
                <a href="/login" className="text-decoration-none"> Login</a> 
              </p>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
