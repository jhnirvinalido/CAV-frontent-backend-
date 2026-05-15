import React, { useState } from "react";
import {
  ShieldCheck,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle,
  X,
  ArrowRight,
  Camera,
  BarChart3,
  CalendarCheck,
} from "lucide-react";
import "./adminLoginPage.css";

const API_BASE_URL = "http://localhost:5001";

function AdminAlert({ alert, onClose }) {
  if (!alert.open) return null;

  const isSuccess = alert.type === "success";

  return (
    <div className={`adminToast ${isSuccess ? "adminToastSuccess" : "adminToastError"}`}>
      <div className="adminToastIcon">
        {isSuccess ? <CheckCircle size={22} /> : <AlertCircle size={22} />}
      </div>

      <div className="adminToastText">
        <strong>{alert.title}</strong>
        <p>{alert.message}</p>
      </div>

      <button type="button" className="adminToastClose" onClick={onClose}>
        <X size={18} />
      </button>
    </div>
  );
}

function AdminLoginPage({ onAdminLoginSuccess }) {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [adminData, setAdminData] = useState({
    email: "",
    password: "",
  });

  const [alert, setAlert] = useState({
    open: false,
    type: "error",
    title: "",
    message: "",
  });

  const showAlert = (title, message, type = "error") => {
    setAlert({
      open: true,
      type,
      title,
      message,
    });

    setTimeout(() => {
      setAlert((prev) => ({
        ...prev,
        open: false,
      }));
    }, 3500);
  };

  const closeAlert = () => {
    setAlert({
      open: false,
      type: "error",
      title: "",
      message: "",
    });
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setAdminData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAdminLogin = async (event) => {
    event.preventDefault();

    if (!adminData.email.trim() || !adminData.password) {
      showAlert(
        "Missing Information",
        "Please enter your admin email and password.",
        "error"
      );
      return;
    }

    try {
      setIsLoading(true);

      const response = await fetch(`${API_BASE_URL}/admin/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(adminData),
      });

      const result = await response.json();

      if (result.success) {
        localStorage.setItem("admin", JSON.stringify(result.admin));

        showAlert(
          "Admin Login Successful",
          `Welcome, ${result.admin.full_name}!`,
          "success"
        );

        setTimeout(() => {
          if (onAdminLoginSuccess) {
            onAdminLoginSuccess();
          }
        }, 900);

        return;
      }

      showAlert(
        "Admin Login Failed",
        result.message || "Invalid admin email or password.",
        "error"
      );
    } catch (error) {
      console.error("Admin login error:", error);

      showAlert(
        "Connection Error",
        "Make sure your Python backend is running on port 5001.",
        "error"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="adminLoginPage">
      <AdminAlert alert={alert} onClose={closeAlert} />

      <section className="adminLoginShell">
        <div className="adminLoginBrandPanel">
          <div className="adminLogoBox">
            <div className="adminLogo">
              C<span>A</span>V
            </div>
            <p>PHOTO STUDIO & CAFE</p>
          </div>

          <div className="adminHeroText">
            <span>ADMIN PORTAL</span>
            <h1>Manage bookings, customers, and studio operations.</h1>
            <p>
              Secure access for CAV Photo Studio & Cafe administrators. Monitor
              customer transactions, payment status, packages, and schedules.
            </p>
          </div>

          <div className="adminFeatureGrid">
            <article>
              <CalendarCheck size={28} />
              <strong>Bookings</strong>
              <p>Review and manage customer sessions.</p>
            </article>

            <article>
              <BarChart3 size={28} />
              <strong>Reports</strong>
              <p>Track daily activity and transactions.</p>
            </article>

            <article>
              <Camera size={28} />
              <strong>Packages</strong>
              <p>Maintain studio package information.</p>
            </article>
          </div>
        </div>

        <div className="adminLoginFormPanel">
          <form className="adminLoginCard" onSubmit={handleAdminLogin}>
            <div className="adminLockIcon">
              <ShieldCheck size={34} />
            </div>

            <div className="adminLoginTitle">
              <h2>Admin Login</h2>
              <p>Sign in to continue to the admin dashboard.</p>
            </div>

            <div className="adminFormGroup">
              <label>Admin Email</label>
              <div className="adminInputBox">
                <Mail size={21} />
                <input
                  type="email"
                  name="email"
                  placeholder="Enter admin email"
                  value={adminData.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="adminFormGroup">
              <label>Password</label>
              <div className="adminInputBox">
                <LockKeyhole size={21} />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter admin password"
                  value={adminData.password}
                  onChange={handleChange}
                />

                <button
                  type="button"
                  className="adminEyeButton"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <Eye size={21} /> : <EyeOff size={21} />}
                </button>
              </div>
            </div>

            <div className="adminLoginOptions">
              <label>
                <input type="checkbox" />
                Remember this device
              </label>

              <a href="#forgot-admin-password">Forgot password?</a>
            </div>

            <button
              className="adminLoginButton"
              type="submit"
              disabled={isLoading}
            >
              {isLoading ? "Signing in..." : "Sign in as Admin"}
              <ArrowRight size={18} />
            </button>

            <p className="adminSecurityNote">
              <ShieldCheck size={16} />
              This page is for authorized administrators only.
            </p>
          </form>
        </div>
      </section>
    </main>
  );
}

export default AdminLoginPage;