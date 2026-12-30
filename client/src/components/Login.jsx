import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from 'axios'

import AuthPage from "./AuthPage";
import Button from "./ui/Button";
import PasswordInput from "./ui/PasswordInput";
import TextInput from "./ui/TextInput";

const Login = ({ currentUser, setCurrentUser }) => {

    // States pour les inputs et le message d'erreur
    const [login, setLogin] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const navigate = useNavigate(); // Pour rédiriger après le login

    // Fonction pour vérifier l'authentification
    const handleSubmit = async (event) => {
        event.preventDefault();

        console.log("[LOGIN] Tentative de connexion avec :", { login });

        if (!login || !password) {
            console.warn("[LOGIN] Champs manquants.");
            setError("Veuillez remplir tous les champs.");
            return;
        }

        try {
            const response = await axios.post("http://localhost:3000/api/login", {
                login,
                password
            }, {
                withCredentials: true
            });

            console.log("[LOGIN] Réponse serveur :", response.data);

            if (response.status === 200 && response.data.user) {
                console.log("[LOGIN] Connexion réussie :", response.data.user.login);
                setCurrentUser(response.data.user); 
            }
        } catch (err) {
            if (err.response) {
                console.error("[LOGIN] Erreur côté serveur :", err.response.data.message);
                setError(err.response.data.message);
            } else {
                console.error("[LOGIN] Erreur réseau ou inconnue :", err.message);
                setError("Erreur de connexion, veuillez réessayer.");
            }
        }
    };

    useEffect(() => {
        if (currentUser) {
            navigate("/forum");
        }
    }, [currentUser, navigate]);


    // La voiture réagit à la connexion
    const feux = error ? "warning" : password ? "phares" : login ? "veilleuses" : "eteints";

    return (
        <AuthPage login={login} feux={feux} title="Prenez le volant">
            <form className="auth-form" onSubmit={handleSubmit}>
                <TextInput
                    id="chp_login"
                    label="Login"
                    autoComplete="username"
                    value={login}
                    onChange={(e) => { setLogin(e.target.value); setError(""); }}
                />
                <PasswordInput
                    id="chp_password"
                    label="Mot de passe"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setError(""); }}
                    error={error}
                />
                <Button type="submit">Se connecter</Button>
            </form>
            <p className="auth-footer">
                Pas encore de compte ? <Link to="/register">Demander une invitation</Link>
            </p>
        </AuthPage>
    );
};

export default Login;
