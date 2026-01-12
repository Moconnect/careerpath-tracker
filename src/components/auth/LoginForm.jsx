import { useState } from "react";

const LoginForm = ({ onSwitch, onSuccess }) => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("LOGIN SUBMIT", formData);
    onSuccess(formData);
  };

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Welcome Back</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="email"
          placeholder="Email"
          className="auth-input"
          value={formData.email}
          onChange={(e) =>
            setFormData({ ...formData, email: e.target.value })
          }
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="auth-input"
          value={formData.password}
          onChange={(e) =>
            setFormData({ ...formData, password: e.target.value })
          }
          required
        />

        <button
          type="submit"
          className="w-full py-3 rounded-lg bg-[#d5defd] font-semibold hover:opacity-90 transition"
        >
          Login
        </button>
      </form>

      <p className="text-sm text-center text-[#bbbbbb] mt-6">
        Don’t have an account?{" "}
        <button onClick={onSwitch} className="text-[#f0cbd7] font-medium">
          Register
        </button>
      </p>
    </div>
  );
};

export default LoginForm;
