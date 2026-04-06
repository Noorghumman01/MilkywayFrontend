import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import axios from "axios";
import Swal from "sweetalert2";
import AppContext from "../../../../context/AppContext";
import "../../../../assets/styles/customer/CustomerLogin.css";
import { Spinner } from "react-bootstrap";

const CustomerLogin = () => {
  const navigate = useNavigate();
  const { baseUrl } = useContext(AppContext);
  const [showPw, setShowPw] = useState(false);
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isButtonLoading, setIsButtonLoading] = useState(false);

  // auto login
  useEffect(() => {
    setIsLoading(true);
    const savedPhone = localStorage.getItem("customerPhone");
    const savedPassword = localStorage.getItem("customerPassword");
    // const savedCustomerId = localStorage.getItem("customerId");
    
    if (savedPhone && savedPassword) {
      autoLogin(savedPhone, savedPassword);
    }
  }, []);

  const autoLogin = (savedPhone, savedPassword) => {
    setIsLoading(true);
    const formData = new FormData();
    formData.append("phonenumber", savedPhone);
    formData.append("password", savedPassword);

    axios
      .post(`${baseUrl}/customer/auth/loginCustomer`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then((response) => {
        if (response.data.success === true) {
          navigate("/customer/dashboard");
          setIsLoading(false);
        }
      })
      .catch((error) => {
        console.log(error);
        setIsLoading(false);
      }).finally(()=>{
        setIsLoading(false);
      })
  };
  const customerLogin = () => {
    // setIsLoading(true);
    setIsButtonLoading(true);
    console.log("Login function called");
    console.log(phone, password);
    const formData = new FormData();
    formData.append("phonenumber", phone);
    formData.append("password", password);
    axios
      .post(`${baseUrl}/customer/auth/loginCustomer`, formData, {
        "Content-type": "multipart-formdata",
      })
      .then((response) => {
        if (response.data.success == true) {
          console.log(response.data);
          localStorage.setItem("customerPhone", phone);
          localStorage.setItem("customerPassword", password);
          // localStorage.setItem("customerId", response.data.customer.id);
          // navigate("/customer/dashboard");
          const customerId = response.data?.customer?.id;

    console.log("Customer ID:", customerId);

    if (customerId) {
      localStorage.setItem("customerId", customerId);
    } else {
      console.log("❌ customerId API response me nahi mila");
    }

    navigate("/customer/dashboard");
  
          Swal.fire({
            title: "Welcome Back!",
            text: "Hello How are you today!",
            icon: "success",
            confirmButtonText: "Close",
          });
          // setIsLoading(false);
          setIsButtonLoading(false);
        } else if (response.data.success === false) {
          Swal.fire({
            title: "oops",
            // text: "Unable to login in !",
            text: response.data.message,
            icon: "error",
            confirmButtonText: "Close",
          });
          setIsButtonLoading(false);
        }
      })
      .catch((error) => {
        console.log(error);
        setIsButtonLoading(false);
      })
      .finally(() => {
        setIsButtonLoading(false);
      });
  };

  return (
    <>
      <div className="clog-bg">
        {!isLoading ? (
          <div className="d-flex justify-content-center align-item-center">
            <Spinner animation="border" role="status">
              <span className="visually-hidden">Loading...</span>
            </Spinner>
          </div>
        ) : (
          <div className="clog-card">
            <div className="clog-logo-wrap">
              <div className="clog-logo">
                <i className="bi bi-droplet-fill" />
              </div>
            </div>

            <h1 className="clog-title">Welcome Back</h1>
            <p className="clog-subtitle">Sign in to your MilkyWay account</p>

            <div className="clog-form-group">
              <label className="clog-label">Phone Number</label>
              <div className="clog-input-wrap">
                <i className="bi bi-telephone clog-input-icon" />
                <input
                  className="clog-input"
                  placeholder="03001234567"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  // onKeyDown={handleKey}
                />
              </div>
            </div>

            <div className="clog-form-group">
              <label className="clog-label">Password</label>
              <div className="clog-input-wrap">
                <i className="bi bi-lock clog-input-icon" />
                <input
                  className="clog-input clog-input--pw"
                  type={showPw ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  // onKeyDown={handleKey}
                />
                <button
                  className="clog-pw-eye"
                  type="button"
                  onClick={() => setShowPw((s) => !s)}
                >
                  {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {/* {error && <p className="clog-error">{error}</p>} */}

            <button
              className="clog-submit-btn"
              onClick={customerLogin}
              disabled={isButtonLoading}
            >
              {isButtonLoading ? "Loggin in..." : "Login"}
              {/* Login */}
            </button>

            <p className="clog-register-link">
              Don't have an account?{" "}
              <button
                className="clog-link-btn"
                onClick={() => navigate("/customer/register")}
              >
                Create Account
              </button>
            </p>
          </div>
        )}
      </div>
    </>
  );
};

export default CustomerLogin;
