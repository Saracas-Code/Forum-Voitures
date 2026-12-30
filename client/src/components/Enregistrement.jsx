import { Link } from "react-router-dom";
import { useState } from "react";
import axios from 'axios'

import AuthPage from "./AuthPage";
import Button from "./ui/Button";
import PasswordInput from "./ui/PasswordInput";
import TextInput from "./ui/TextInput";

const Enregistrement = () => {

    // States pour les inputs et le message d'erreur
    const [prenom, setPrenom] = useState("");
    const [nom, setNom] = useState("");
    const [login, setLogin] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [retapez, setRetapez] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");


    // Fonction pour verifier la registration
    const handleSubmit = (event) => {
        event.preventDefault(); // Eviter le rechargement

        console.log("[ENREGISTREMENT] Formulaire soumis avec :", { prenom, nom, login, email });
    
        if (!prenom || !nom || !login || !email || !password || !retapez) {
            console.warn("[ENREGISTREMENT] Champs manquants");
            setError("Veuillez remplir tous les champs");
            setSuccess("");
            return;
        }
    
        if (password !== retapez) {
            console.warn("[ENREGISTREMENT] Mot de passe non confirme");
            setError("Les mots de passe ne sont pas identiques");
            setSuccess("");
            return;
        }
    
        setError("");
    
        // REQUEST AU SERVEUR POUR AJOUTER L'UTILISATEUR 
        axios
            .post("http://localhost:3000/api/register", 
            // Body
            { 
                prenom,
                nom,
                login,
                email,
                password
            },
            // Config de petition
            {
                withCredentials: true // cookies
            })
            .then((response) => {
                console.log("[ENREGISTREMENT] Reponse serveur :", response.data);
                if (response.data.message) {
                    setSuccess(response.data.message);  // Reponse exiteuse => message
                }
            })
            .catch((error) => {
                console.error("[ENREGISTREMENT] Erreur serveur :", error.response?.data || error.message);
                setError(error.response?.data?.message || "Erreur lors de l'inscription");
            });
    };

    const feux = error ? "warning" : success || password ? "phares" : login ? "veilleuses" : "eteints";

    if (success) {
        return (
            <AuthPage login={login} feux={feux} title="C’est envoyé">
                <p className="auth-message" role="status">Un administrateur doit accepter votre invitation. Patience, shur.</p>
                <Link className="ui-button ui-button--primary ui-button--md" to="/login">Retour à la connexion</Link>
            </AuthPage>
        );
    }

    return (
        <AuthPage login={login} feux={feux} title="Votre invitation, shur">
            <form className="auth-form auth-form--two" onSubmit={handleSubmit} onChange={() => setError("")}>
                <TextInput id="chp_prenom" label="Prénom" autoComplete="given-name" value={prenom} onChange={(e) => setPrenom(e.target.value)} />
                <TextInput id="chp_nom" label="Nom" autoComplete="family-name" value={nom} onChange={(e) => setNom(e.target.value)} />
                <TextInput id="chp_login" label="Login" autoComplete="username" value={login} onChange={(e) => setLogin(e.target.value)} />
                <TextInput id="chp_email" label="Email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                <PasswordInput id="chp_password" label="Mot de passe" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} />
                <PasswordInput id="chp_retapez" label="Confirmation" autoComplete="new-password" value={retapez} onChange={(e) => setRetapez(e.target.value)} />
                {error && <p className="ui-error form-span-full" role="alert">{error}</p>}
                <Button type="submit" className="form-span-full">Demander une invitation</Button>
            </form>
            <p className="auth-footer">
                Déjà un compte ? <Link to="/login">Se connecter</Link>
            </p>
        </AuthPage>
    );
};

export default Enregistrement;
