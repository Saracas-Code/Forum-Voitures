import "../styles/ProfileList.css";
import axios from "axios";
import Button from "./ui/Button";
import Plaque from "./ui/Plaque";

const ProfileView = ({ user, currentUser, onRoleChange, onReject, onValidate, isInscription = false }) => {

    const canToggleAdmin = currentUser?.role === "admin" && currentUser?.login !== user?.login;

    // Changer le rôle d'un utilisateur
    const handleToggleAdmin = async () => {
        const newRole = user.role === "admin" ? "member" : "admin";

        if (currentUser.role != "admin") {
            console.error(`[PROFILE VIEW] Erreur lors du changement de rôle : ${currentUser.login} n'est pas un admin`)
        }

        console.log(`[PROFILE VIEW] Tentative de changement de rôle pour ${user.login} → ${newRole}`);

        try {
            await axios.put(`http://localhost:3000/api/users/${user._id}/role`, {
                role: newRole
            }, { withCredentials: true });

            console.log(`[PROFILE VIEW] Rôle mis à jour avec succès : ${user.login} est maintenant ${newRole}`);
            onRoleChange(user._id, newRole);
        } catch (err) {
            console.error(`[PROFILE VIEW] Erreur lors du changement de rôle pour ${user.login} :`, err.response?.data || err.message);
        }
    };


    // MODE INSCRIPTION :
    // Valider user (asignar rol "member")
    const handleValidate = async () => {

        if (currentUser.role != "admin") {
            console.error(`[PROFILE VIEW] Erreur lors de la validation : ${currentUser.login} n'est pas un admin`)
        }

        console.log(`[PROFILE VIEW] Validation de l'utilisateur : ${user.login}`);

        try {
            await onValidate(user._id);
        } catch (err) {
            console.error(`[PROFILE VIEW] Erreur lors de la validation de ${user.login} :`, err.response?.data || err.message);
            alert(`Erreur lors de l'acceptation de ${user.login}`);
        }
    };

    // Rejecter user
    const handleReject = () => {

        if (currentUser.role != "admin") {
            console.error(`[PROFILE VIEW] Erreur lors de la validation : ${currentUser.login} n'est pas un admin`)
        }

        if (window.confirm(`Êtes-vous sûr de vouloir refuser l'inscription de ${user.login} ?`)) {
            console.log(`[PROFILE VIEW] Rejet de l'utilisateur : ${user.login}`);
            onReject(user._id);
        }
    };

    return (
        <li className="profile-card">
            <Plaque size="md">{user.login}</Plaque>
            <h2>
                {user.prenom} {user.nom}
                {user.role === "admin" && <span className="role">Admin</span>}
            </h2>
            <p className="email">{user.email}</p>
            {user.description && <p className="description">{user.description}</p>}

            {isInscription ? (
                <div className="admin-actions">
                    <Button size="sm" onClick={handleValidate}>Accepter</Button>
                    <Button size="sm" variant="ghost" onClick={handleReject}>Refuser</Button>
                </div>
            ) : (
                canToggleAdmin && (
                    <div className="admin-actions">
                        <Button size="sm" variant="secondary" onClick={handleToggleAdmin}>
                            {user.role === "admin" ? "Retirer rôle admin" : "Faire admin"}
                        </Button>
                    </div>
                )
            )}
        </li>
    );
};

export default ProfileView;
