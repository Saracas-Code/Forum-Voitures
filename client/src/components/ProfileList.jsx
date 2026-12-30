import ProfileView from "./ProfileView";
import { useState, useEffect } from "react";
import axios from "axios";

const ProfileList = ({ currentUser }) => {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        console.log("[PROFILE LIST] Chargement des utilisateurs validés...");

        axios.get("http://localhost:3000/api/users?validated=true", { withCredentials: true })
            .then(res => {
                setUsers(res.data);
                console.log(`[PROFILE LIST] ${res.data.length} utilisateur(s) validé(s) chargé(s).`);
            })
            .catch(err => {
                console.error("[PROFILE LIST] Erreur lors du chargement des utilisateurs :", err.message);
            });
    }, []);

    const handleRoleChange = (userId, newRole) => {
        console.log(`[PROFILE LIST] Changement de rôle pour l'utilisateur ${userId} → ${newRole}`);

        setUsers(prevUsers =>
            prevUsers.map(u =>
                u._id === userId ? { ...u, role: newRole } : u
            )
        );
    };

    return (
        <ul className="profile-cards">
            {users
                .filter(u => u.login !== currentUser.login)
                .map(user => (
                    <ProfileView key={user.login} user={user} currentUser={currentUser} onRoleChange={handleRoleChange} />
                ))}
        </ul>
    );
};

export default ProfileList;
