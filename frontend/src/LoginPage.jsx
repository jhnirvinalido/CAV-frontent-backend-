import React, { useState } from "react";
import {
  Camera,
  Coffee,
  BadgePercent,
  Image,
  Mail,
  LockKeyhole,
  User,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle,
  X,
} from "lucide-react";
import "./loginPage.css";

const API_BASE_URL = "http://localhost:5001";

const loginFeatures = [
  {
    title: "Easy booking",
    description: "Book your session in just few clicks",
    icon: Camera,
  },
  {
    title: "Your Memories",
    description: "Access and manage your photos",
    icon: Image,
  },
  {
    title: "Special Offers",
    description: "Get exclusive deals and discount",
    icon: BadgePercent,
  },
  {
    title: "Cafe perks",
    description: "Enjoy rewards and cafe benefits",
    icon: Coffee,
  },
];

function GoogleLogo() {
  return (
    <svg className="socialLogo" viewBox="0 0 48 48" aria-hidden="true">
      <path
        fill="#FFC107"
        d="M43.611 20.083H42V20H24v8h11.303C33.654 32.657 29.223 36 24 36c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"
      />
      <path
        fill="#FF3D00"
        d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"
      />
      <path
        fill="#4CAF50"
        d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"
      />
      <path
        fill="#1976D2"
        d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"
      />
    </svg>
  );
}

function FacebookLogo() {
  return (
    <svg className="socialLogo" viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="22" fill="#1877F2" />
      <path
        fill="#FFFFFF"
        d="M29.6 25.2l.8-5.2h-5v-3.4c0-1.5.7-2.8 2.9-2.8h2.3V9.4S28.5 9 26.5 9c-4.2 0-6.9 2.5-6.9 7.1V20H15v5.2h4.6V38h5.8V25.2h4.2z"
      />
    </svg>
  );
}

function ModernAuthAlert({ alert, onClose }) {
  if (!alert.open) return null;

  const isSuccess = alert.type === "success";

  return (
    <div className={`authToast ${isSuccess ? "successToast" : "errorToast"}`}>
      <div className="authToastIcon">
        {isSuccess ? <CheckCircle size={22} /> : <AlertCircle size={22} />}
      </div>

      <div className="authToastText">
        <strong>{alert.title}</strong>
        <p>{alert.message}</p>
      </div>

      <button type="button" className="authToastClose" onClick={onClose}>
        <X size={18} />
      </button>
    </div>
  );
}

function LoginPage({ onLoginSuccess }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [authAlert, setAuthAlert] = useState({
    open: false,
    type: "error",
    title: "",
    message: "",
  });

  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [signupData, setSignupData] = useState({
    full_name: "",
    email: "",
    password: "",
    confirm_password: "",
  });

  const showAuthAlert = (title, message, type = "error") => {
    setAuthAlert({
      open: true,
      type,
      title,
      message,
    });

    setTimeout(() => {
      setAuthAlert((prev) => ({
        ...prev,
        open: false,
      }));
    }, 3500);
  };

  const closeAuthAlert = () => {
    setAuthAlert({
      open: false,
      type: "error",
      title: "",
      message: "",
    });
  };

  const handleLoginChange = (event) => {
    const { name, value } = event.target;

    setLoginData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSignupChange = (event) => {
    const { name, value } = event.target;

    setSignupData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSignup = async (event) => {
    event.preventDefault();

    if (
      !signupData.full_name.trim() ||
      !signupData.email.trim() ||
      !signupData.password ||
      !signupData.confirm_password
    ) {
      showAuthAlert(
        "Missing Information",
        "Please complete all signup fields.",
        "error"
      );
      return;
    }

    if (signupData.password !== signupData.confirm_password) {
      showAuthAlert(
        "Password Mismatch",
        "Password and confirm password do not match.",
        "error"
      );
      return;
    }

    if (signupData.password.length < 6) {
      showAuthAlert(
        "Weak Password",
        "Password must be at least 6 characters.",
        "error"
      );
      return;
    }

    try {
      setIsLoading(true);

      const response = await fetch(`${API_BASE_URL}/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(signupData),
      });

      const result = await response.json();

      if (result.success) {
        showAuthAlert(
          "Signup Successful",
          result.message || "Your account has been created. You can now login.",
          "success"
        );

        setSignupData({
          full_name: "",
          email: "",
          password: "",
          confirm_password: "",
        });

        setLoginData({
          email: signupData.email,
          password: "",
        });

        setTimeout(() => {
          setIsSignUp(false);
        }, 800);

        return;
      }

      showAuthAlert(
        "Signup Failed",
        result.message || "Unable to create account. Please try again.",
        "error"
      );
    } catch (error) {
      console.error("Signup error:", error);

      showAuthAlert(
        "Connection Error",
        "Signup failed. Make sure the Python backend is running on port 5001.",
        "error"
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = async (event) => {
    event.preventDefault();

    if (!loginData.email.trim() || !loginData.password) {
      showAuthAlert(
        "Missing Information",
        "Please enter your email and password.",
        "error"
      );
      return;
    }

    try {
      setIsLoading(true);

      const response = await fetch(`${API_BASE_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(loginData),
      });

      const result = await response.json();

      if (result.success) {
        localStorage.setItem("customer", JSON.stringify(result.user));

        showAuthAlert(
          "Login Successful",
          `Welcome, ${result.user.full_name}!`,
          "success"
        );

        setTimeout(() => {
          if (onLoginSuccess) {
            onLoginSuccess();
          }
        }, 900);

        return;
      }

      showAuthAlert(
        "Login Failed",
        result.message || "Wrong email or password. Please try again.",
        "error"
      );
    } catch (error) {
      console.error("Login error:", error);

      showAuthAlert(
        "Connection Error",
        "Login failed. Make sure the Python backend is running on port 5001.",
        "error"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="loginPage">
      <ModernAuthAlert alert={authAlert} onClose={closeAuthAlert} />

      <header className="loginHeader">
        <div className="loginLogoBox">
          <div className="loginLogo">
            C<span>A</span>V
          </div>
          <p>PHOTO STUDIO & CAFE</p>
        </div>
      </header>

      <section className="loginWrapper">
        <div className="loginLeft">
          <div className="loginPhoto"></div>

          <div className="loginWelcome">
            <h2>
              {isSignUp
                ? "Create your account with CAV Photo studio and cafe!"
                : "Welcome to CAV photo studio and cafe!"}
            </h2>

            <p>
              {isSignUp
                ? "Join CAV Photo studio and Cafe and start your memories here!"
                : "Log in to your account to continue booking and create your memories!"}
            </p>

            <div className="loginFeatureGrid">
              {loginFeatures.map(({ title, description, icon: Icon }) => (
                <article className="loginFeature" key={title}>
                  <Icon size={42} />
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div className="loginRight">
          {!isSignUp ? (
            <form className="loginCard" onSubmit={handleLogin}>
              <div className="loginDividerIcon">
                <span></span>
                <Coffee size={58} fill="#a64f2e" color="#a64f2e" />
                <span></span>
              </div>

              <div className="loginTitle">
                <h1>Log in to your Account</h1>
                <p>Welcome to CAV! Please enter your account.</p>
              </div>

              <div className="loginFormGroup">
                <label>Email address</label>

                <div className="loginInputBox">
                  <Mail size={22} />

                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={loginData.email}
                    onChange={handleLoginChange}
                  />
                </div>
              </div>

              <div className="loginFormGroup">
                <label>Password</label>

                <div className="loginInputBox">
                  <LockKeyhole size={22} />

                  <input
                    type={showLoginPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    value={loginData.password}
                    onChange={handleLoginChange}
                  />

                  <button
                    type="button"
                    className="eyeButton"
                    onClick={() => setShowLoginPassword(!showLoginPassword)}
                  >
                    {showLoginPassword ? (
                      <Eye size={24} />
                    ) : (
                      <EyeOff size={24} />
                    )}
                  </button>
                </div>
              </div>

              <div className="loginOptions">
                <label>
                  <input type="checkbox" />
                  <span>Remember me</span>
                </label>

                <a href="#forgot">Forgot password?</a>
              </div>

              <button
                className="loginSubmitBtn"
                type="submit"
                disabled={isLoading}
              >
                {isLoading ? "Logging in..." : "Log in"}
              </button>

              <div className="loginOr">
                <span></span>
                <p>or</p>
                <span></span>
              </div>

              <button className="socialBtn googleBtn" type="button">
                <GoogleLogo />
                Continue with Google
              </button>

              <button className="socialBtn facebookBtn" type="button">
                <FacebookLogo />
                Continue with Facebook
              </button>

              <p className="signupText">
                Don&apos;t have account?{" "}
                <button type="button" onClick={() => setIsSignUp(true)}>
                  Sign up
                </button>
              </p>
            </form>
          ) : (
            <form className="loginCard signupCard" onSubmit={handleSignup}>
              <div className="loginDividerIcon signupDividerIcon">
                <span></span>
                <Coffee size={58} fill="#a64f2e" color="#a64f2e" />
                <span></span>
              </div>

              <div className="loginTitle signupTitle">
                <h1>Sign Up</h1>
                <p>Create an account to get started</p>
              </div>

              <div className="loginFormGroup">
                <label>Full name</label>

                <div className="loginInputBox">
                  <User size={22} />

                  <input
                    type="text"
                    name="full_name"
                    placeholder="Enter your full name"
                    value={signupData.full_name}
                    onChange={handleSignupChange}
                  />
                </div>
              </div>

              <div className="loginFormGroup">
                <label>Email address</label>

                <div className="loginInputBox">
                  <Mail size={22} />

                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={signupData.email}
                    onChange={handleSignupChange}
                  />
                </div>
              </div>

              <div className="loginFormGroup">
                <label>Password</label>

                <div className="loginInputBox">
                  <LockKeyhole size={22} />

                  <input
                    type={showSignupPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    value={signupData.password}
                    onChange={handleSignupChange}
                  />

                  <button
                    type="button"
                    className="eyeButton"
                    onClick={() => setShowSignupPassword(!showSignupPassword)}
                  >
                    {showSignupPassword ? (
                      <Eye size={24} />
                    ) : (
                      <EyeOff size={24} />
                    )}
                  </button>
                </div>
              </div>

              <div className="loginFormGroup">
                <label>Confirm Password</label>

                <div className="loginInputBox">
                  <LockKeyhole size={22} />

                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirm_password"
                    placeholder="Re-enter your password"
                    value={signupData.confirm_password}
                    onChange={handleSignupChange}
                  />

                  <button
                    type="button"
                    className="eyeButton"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? (
                      <Eye size={24} />
                    ) : (
                      <EyeOff size={24} />
                    )}
                  </button>
                </div>
              </div>

              <div className="termsRow">
                <input type="checkbox" />
                <span>
                  I agree to the{" "}
                  <a href="#terms">Terms of Services and Privacy Policy</a>
                </span>
              </div>

              <button
                className="loginSubmitBtn signupSubmitBtn"
                type="submit"
                disabled={isLoading}
              >
                {isLoading ? "Signing up..." : "Sign Up"}
              </button>

              <div className="loginOr">
                <span></span>
                <p>or</p>
                <span></span>
              </div>

              <button className="socialBtn googleBtn" type="button">
                <GoogleLogo />
                Continue with Google
              </button>

              <button className="socialBtn facebookBtn" type="button">
                <FacebookLogo />
                Continue with Facebook
              </button>

              <p className="signupText">
                Already have an account?{" "}
                <button type="button" onClick={() => setIsSignUp(false)}>
                  Login
                </button>
              </p>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}

export default LoginPage;