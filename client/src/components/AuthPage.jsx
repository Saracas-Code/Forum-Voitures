import Voiture from "./Voiture";
import Plaque from "./ui/Plaque";
import "../styles/forms.css";

// Mise en page commune de la connexion et de l'inscription : la voiture d'un côté, le formulaire de l'autre
const AuthPage = ({ login, feux, title, children }) => (
    <div className="auth-page">
        <Voiture login={login} feux={feux} />
        <main className="auth-panel">
            <Plaque size="lg">Forum Voitures</Plaque>
            <div>
                <h1>{title}</h1>
                <p className="auth-devise">Ici, on parle de tout. Parfois de voitures.</p>
            </div>
            {children}
        </main>
    </div>
);

export default AuthPage;
