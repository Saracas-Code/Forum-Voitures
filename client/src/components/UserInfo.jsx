import Button from "./ui/Button";
import Plaque from "./ui/Plaque";
import TextInput from "./ui/TextInput";

const LABELS = { prenom: "Prénom", nom: "Nom", description: "Description" };

const UserInfo = ({ userData, editMode, setEditMode, handleSave, handleCancel, setUserData, setOriginalData }) => {

    const editer = () => {
        setOriginalData(userData);
        setEditMode(true);
    };

    return (
        <section className="user-info">
            <Plaque size="xl">{userData.login}</Plaque>

            {editMode ? (
                <form onSubmit={(e) => { e.preventDefault(); handleSave(); }}>
                    {Object.entries(LABELS).map(([field, label]) => (
                        <TextInput
                            key={field}
                            id={`profil_${field}`}
                            label={label}
                            multiline={field === "description"}
                            required
                            value={userData[field] || ""}
                            onChange={(e) => setUserData({ ...userData, [field]: e.target.value })}
                        />
                    ))}
                    <div className="admin-actions">
                        <Button type="submit" size="sm">Enregistrer</Button>
                        <Button type="button" variant="ghost" size="sm" onClick={handleCancel}>Annuler</Button>
                    </div>
                </form>
            ) : (
                <>
                    <h2>
                        {userData.prenom} {userData.nom}
                        {userData.role === "admin" && <span className="role">Admin</span>}
                    </h2>
                    <p className="email">{userData.email}</p>
                    {userData.description && <p className="description">{userData.description}</p>}
                    <div className="admin-actions">
                        <Button variant="secondary" size="sm" onClick={editer}>Modifier</Button>
                    </div>
                </>
            )}
        </section>
    );
};

export default UserInfo;
