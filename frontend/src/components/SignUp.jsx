import React from 'react'
import { authStyles as styles } from '../assets/dummystyle'
import { useState, useContext } from 'react'
import { userContext } from '../context/UserContext.jsx'
import { useNavigate } from 'react-router-dom'
import { validateEmail } from '../utils/helper.js'
import axiosInstance from '../utils/axiosInstance.js'
import { API_PATHS } from '../utils/apiPaths.js'
import { Inputs } from './Inputs.jsx'

const SignUp = ({ setCurrentPage }) => {

    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const [error, setError] = useState(null);
    const { updateUser } = useContext(userContext);
    const navigate = useNavigate();

    const handleSignUp = async (e) => {
        e.preventDefault();
        if (!fullName) {
            setError("Le nom complet est requis.");
            return
        }
        if (!validateEmail(email)) {
            setError("Format d'email invalide.");
            return
        }
        if (!password) {
            setError("Le mot de passe est requis.");
            return
        }
        setError('');

        try {
            const response = await axiosInstance.post(API_PATHS.AUTH.REGISTER, {
                name: fullName,
                email,
                password
            })
            const { token } = response.data;
            if (token) {
                localStorage.setItem('token', token);
                updateUser(response.data);
                navigate('/');
            }
            
        } catch (error) {
            setError(error.response?.data?.message || "Erreur lors de l'inscription. Veuillez réessayer.");
            
        }
    }

  return (
    <div className={styles.signupContainer}>
        <div className={styles.headerWrapper}>
            <h3 className={styles.signupTitle}>Créer un compte</h3>
            <p className={styles.signupSubtitle}>Veuillez remplir les informations ci-dessous pour vous inscrire.</p>
        </div>
        {/* Form */}
        <form onSubmit={handleSignUp} className={styles.signupForm}>
            <Inputs value={fullName} onChange={({ target }) => setFullName(target.value)}
                label='Nom complet'
                placeholder='Malick Ndiaye' 
                type='text'
                />
            <Inputs value={email} onChange={({ target }) => setEmail(target.value)}
                label='Email'
                placeholder='malick@example.com'
                type='email'
            />
            <Inputs value={password} onChange={({ target }) => setPassword(target.value)}
                label='Mot de passe'
                placeholder='minimum 8 caractères'
                type='password'
            />
            {error && <div className={styles.errorMessage}>{error}</div>}
            <button type='submit' className={styles.signupSubmit}>S'Inscrire</button>

            {/* Footer */}
            <p className={styles.switchText}>
                Déjà un compte?{' '}
                <button type='button' className={styles.signupSwitchButton} onClick={() => setCurrentPage('login')}>
                    se connecter
                </button>
            </p>

        </form>

    </div>
  )
}

export default SignUp