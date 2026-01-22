import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import API from "../utilities/api";
import { AuthContext } from "../context/AuthContext";

const Login = () => {
  const { loginUser } = useContext(AuthContext);
  const navigate = useNavigate();

  // Form state
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", form);

      // Save user and token globally
      loginUser(res.data.user, res.data.token);

      // Show success message (optional)
      setMessage("Login successful!");

      // Redirect to dashboard
      navigate("/dashboard");
    } catch (error) {
      // Display server error or fallback message
      setMessage(error.response?.data?.message || "Error logging in");
      // console.error("LOGIN ERROR:", error);
    }
  };

  return (
    <div>
      <h2>Login</h2>
      {message && <p>{message}</p>}

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;