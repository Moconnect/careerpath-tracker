import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import AuthCard from "../components/auth/AuthCard";
import LoginForm from "../components/auth/LoginForm";
import RegisterForm from "../components/auth/RegisterForm";

const Auth = () => {
  const [mode, setMode] = useState("login");
  const navigate = useNavigate();
  const { login } = useAuth();

  // Called after successful login or register
  const handleAuthSuccess = (userData) => {
    login(userData);          // set authenticated state
    navigate("/dashboard");   // redirect to dashboard
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-[#dbe6db] px-4">
      <AnimatePresence mode="wait">
        <motion.div
          key={mode}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.35 }}
        >
          <AuthCard>
            {mode === "login" ? (
              <LoginForm
                onSwitch={() => setMode("register")}
                onSuccess={handleAuthSuccess}
              />
            ) : (
              <RegisterForm
                onSwitch={() => setMode("login")}
                onSuccess={handleAuthSuccess}
              />
            )}
          </AuthCard>
        </motion.div>
      </AnimatePresence>
    </section>
  );
};

export default Auth;
