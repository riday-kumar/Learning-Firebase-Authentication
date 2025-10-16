// import { createUserWithEmailAndPassword } from "firebase/auth";
import React, { useContext, useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link } from "react-router";
import { AuthContext } from "../Context/AuthContext/AuthContext";
// import { auth } from "../Firebase/Firebase.config";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleEye = (e) => {
    e.preventDefault();
    setShowPassword(!showPassword);
  };

  const { createUser } = useContext(AuthContext);

  const handleRegisterForm = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    createUser(email, password)
      .then((result) => {
        const user = result.user;
        console.log(user);
        setSuccess(true);
        e.target.reset();
      })
      .catch((error) => {
        const errorMessage = error.message;
        setError(errorMessage);
      });
  };

  // const handleRegisterForm = (e) => {
  //   e.preventDefault();
  //   const email = e.target.email.value;
  //   const password = e.target.password.value;
  //   console.log(email, password);

  //   const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  //   const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*d).{6,}$/;

  //   if (!emailPattern.test(email)) {
  //     setError("Please enter a valid email address (e.g. user@example.com)");
  //     return;
  //   } else if (!passwordPattern.test(password)) {
  //     setError(
  //       "Password must contain at least 6 characters, including one uppercase letter, one lowercase letter, and one number."
  //     );
  //     return;
  //   } else {
  //     setError("");
  //     setSuccess(false);
  //   }

  //   // reset all error and success;

  //   createUserWithEmailAndPassword(auth, email, password)
  //     .then((userCredential) => {
  //       const user = userCredential.user;
  //       console.log(user);
  //       setSuccess(true);
  //       e.target.reset();
  //     })
  //     .catch((error) => {
  //       const errorMessage = error.message;
  //       setError(errorMessage);
  //     });
  // };

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col space-y-5">
        <div className="text-center lg:text-left">
          <h1 className="text-5xl font-bold">Register Now</h1>
        </div>
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            {error && <p className="text-red-500 font-medium">{error}</p>}
            {success && (
              <p className="text-green-500 font-medium">Sign Up Successfully</p>
            )}
            <form onSubmit={handleRegisterForm}>
              <fieldset className="fieldset">
                <label className="label">Email</label>
                {/* email */}
                <input
                  type="email"
                  name="email"
                  className="input"
                  placeholder="Email"
                />
                <label className="label">Password</label>
                <div className="relative">
                  {/* password */}
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    className="input"
                    placeholder="Password"
                  />
                  <button
                    onClick={handleEye}
                    className="absolute top-3 right-5 text-[20px]"
                  >
                    {showPassword ? <FaEye /> : <FaEyeSlash />}
                  </button>
                </div>
                {/* <div>
                  <a className="link link-hover">Forgot password?</a>
                </div> */}
                <button className="btn btn-neutral mt-4">Sign Up</button>
              </fieldset>
            </form>
            <p>
              Already have an account? Please{" "}
              <span className="font-bold">
                <Link to="/login">Login</Link>
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
