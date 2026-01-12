import { useState } from "react";

const RegisterForm = ({ onSwitch, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    console.log("REGISTER SUBMIT", formData);
    onSuccess(formData);
  };

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Create Account</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          placeholder="Full Name"
          className="auth-input"
          value={formData.name}
          onChange={(e) =>
            setFormData({ ...formData, name: e.target.value })
          }
          required
        />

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

        <input
          type="password"
          placeholder="Confirm Password"
          className="auth-input"
          value={formData.confirmPassword}
          onChange={(e) =>
            setFormData({ ...formData, confirmPassword: e.target.value })
          }
          required
        />

        <button
          type="submit"
          className="w-full py-3 rounded-lg bg-[#f0cbd7] font-semibold hover:opacity-90 transition"
        >
          Register
        </button>
      </form>

      <p className="text-sm text-center text-[#bbbbbb] mt-6">
        Already have an account?{" "}
        <button onClick={onSwitch} className="text-[#d5defd] font-medium">
          Login
        </button>
      </p>
    </div>
  );
};

export default RegisterForm;
