import { useNavigate } from "react-router-dom";
import { FiMessageSquare, FiLock, FiUsers, FiUserCheck, FiUser, FiLogOut } from "react-icons/fi";
import axios from "axios";
import Auteur from "./ui/Auteur";
import Plaque from "./ui/Plaque";
import "../styles/Sidebar.css";

function SideBar({ currentUser, setCurrentUser, vue, setVue, pendingCount }) {

  const navigate = useNavigate();
  const isAdmin = currentUser?.role === "admin";

  const handleLogout = async () => {
    console.log("[LOGOUT] Tentative de déconnexion...");

    try {
      await axios.post("http://localhost:3000/api/logout", {}, { withCredentials: true });

      console.log("[LOGOUT] Déconnexion réussie. Redirection vers la page de login.");

      setCurrentUser(null);
      navigate("/login");

    } catch (err) {
      console.error("[LOGOUT] Erreur lors de la déconnexion :", err.response?.data || err.message);
    }
  };

  const liens = [
    { id: "forum", texte: "Forum", Icone: FiMessageSquare },
    { id: "membres", texte: "Membres", Icone: FiUsers },
    ...(isAdmin ? [
      { id: "prive", texte: "Forum privé", Icone: FiLock },
      { id: "inscriptions", texte: "Demandes", Icone: FiUserCheck, total: pendingCount },
    ] : []),
    { id: "profil", texte: "Mon profil", Icone: FiUser },
  ];

  return (
    <aside className="sidebar">
      <Plaque size="lg">Forum Voitures</Plaque>

      <nav aria-label="Navigation principale">
        {liens.map(({ id, texte, Icone, total }) => (
          <button key={id} type="button" className="nav-link" aria-current={vue === id ? "page" : undefined} onClick={() => setVue(id)}>
            <Icone aria-hidden="true" />
            <span className="nav-texte">{texte}</span>
            {total > 0 && <span className="nav-total">{total}</span>}
          </button>
        ))}
      </nav>

      <div className="sidebar-user">
        <Auteur login={currentUser?.login || ""} />
        <button type="button" className="ui-icon-button" onClick={handleLogout} title="Se déconnecter" aria-label="Se déconnecter">
          <FiLogOut />
        </button>
      </div>
    </aside>
  );
}

export default SideBar;
