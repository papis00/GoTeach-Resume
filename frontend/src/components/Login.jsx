import React from "react";
import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { userContext } from "../context/UserContext.jsx";
import { validateEmail } from "../utils/helper.js";
import axiosInstance from "../utils/axiosInstance.js";
import { API_PATHS } from "../utils/apiPaths.js";
import { authStyles as styles } from "../assets/dummystyle";
import { Inputs } from "./Inputs.jsx";

const Login = ({ setCurrentPage }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const { updateUser } = useContext(userContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!validateEmail(email)) {
      setError("Format d'email invalide.");
      return;
    }
    if (!password) {
      setError("Le mot de passe est requis.");
      return;
    }
    setError("");

    try {
      const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN, {
        email,
        password,
      });
      const { token } = response.data;
      if (token) {
        localStorage.setItem("token", token);
        updateUser(response.data);
        navigate("/dashboard");
      }
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Erreur lors de la connexion. Veuillez réessayer."
      );
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.headerWrapper}>
        <h3 className={styles.title}>Se connecter à votre compte</h3>
        <p className={styles.subtitle}>
          Connectez-vous pour continuer a creer un CV exceptionnel
        </p>
      </div>
      {/* FORM */}
      <form onSubmit={handleLogin} className={styles.form}>
        <Inputs
          value={email}
          onChange={({ target }) => setEmail(target.value)}
          label="Email"
          placeholder="Entrez votre email"
          type="email"
        />
        <Inputs
          value={password}
          onChange={({ target }) => setPassword(target.value)}
          label="Mot de passe"
          placeholder="Entrez votre mot de passe"
          type="password"
        />
        {error && <div className={styles.errorMessage}>{error}</div>}
        <button type="submit" className={styles.submitButton}>
          Se connecter
        </button>
        <p className={styles.switchText}>
            Pas encore de compte?{" "} 
            <button type="button" onClick={() => setCurrentPage('signup')} className={styles.switchButton}>
                S'inscrire
            </button>
        </p>
      </form>
    </div>
  );
};

export default Login;
