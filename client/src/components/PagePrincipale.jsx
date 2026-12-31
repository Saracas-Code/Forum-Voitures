import { useState, useEffect, useCallback } from "react";
import { Navigate } from "react-router-dom";
import axios from "axios";
import "../styles/PagePrincipale.css";
import SideBar from "./SideBar";
import Forum from "./Forum";
import Recherche from "./Recherche";
import Profile from "./Profile";
import ProfileList from "./ProfileList";
import Inscriptions from "./Inscriptions";

const TITRES = {
    forum: "Derniers messages",
    prive: "Forum privé",
    membres: "Membres",
    inscriptions: "Demandes d’inscription",
    profil: "Mon profil",
};

const PagePrincipale = ({ currentUser, setCurrentUser }) => {

    const [vue, setVue] = useState("forum"); // forum, prive, membres, inscriptions ou profil
    const [filters, setFilters] = useState({});
    const [pendingCount, setPendingCount] = useState(0);

    const isAdmin = currentUser?.role === "admin";
    const isPrivateView = vue === "prive";
    const isForum = vue === "forum" || isPrivateView;

    const fetchPendingCount = useCallback(async () => {
        try {
            const res = await axios.get("http://localhost:3000/api/users/pending-count", {
                withCredentials: true
            });

            console.log(`[PAGE] Inscriptions en attente : ${res.data.count}`);
            setPendingCount(res.data.count);
        } catch (err) {
            console.error("[PAGE] Erreur lors du comptage des inscriptions :", err.message);
        }
    }, []);

    useEffect(() => {
        if (isAdmin) fetchPendingCount();
    }, [isAdmin, fetchPendingCount]);

    // Le forum privé passe en mode nuit
    useEffect(() => {
        document.documentElement.classList.toggle("dark-mode", isPrivateView);
        return () => document.documentElement.classList.remove("dark-mode");
    }, [isPrivateView]);

    // Les filtres ne passent pas d'un forum à l'autre
    const changerVue = (nouvelle) => {
        setFilters({});
        setVue(nouvelle);
        window.scrollTo(0, 0);
    };

    if (!currentUser) return <Navigate to="/login" replace />;

    return (
        <div className="page-layout">
            <SideBar
                currentUser={currentUser}
                setCurrentUser={setCurrentUser}
                vue={vue}
                setVue={changerVue}
                pendingCount={pendingCount}
            />

            <main className="main-section">
                <header className="page-header">
                    <h1>{TITRES[vue]}</h1>
                    {isForum && <Recherche key={vue} onSearch={setFilters} />}
                </header>

                {isForum && <Forum key={vue} currentUser={currentUser} isPrivateView={isPrivateView} filters={filters} />}
                {vue === "membres" && <ProfileList currentUser={currentUser} />}
                {vue === "inscriptions" && <Inscriptions currentUser={currentUser} refetchPendingCount={fetchPendingCount} />}
                {vue === "profil" && <Profile />}
            </main>
        </div>
    );
};

export default PagePrincipale;
