import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import TextInput from "./TextInput";

// Champ de mot de passe avec le bouton pour l'afficher ou le cacher
const PasswordInput = (props) => {
    const [visible, setVisible] = useState(false);
    const label = visible ? "Cacher le mot de passe" : "Afficher le mot de passe";

    return (
        <TextInput
            {...props}
            type={visible ? "text" : "password"}
            rightSlot={
                <button type="button" className="ui-icon-button" onClick={() => setVisible(!visible)} title={label} aria-label={label}>
                    {visible ? <FiEyeOff /> : <FiEye />}
                </button>
            }
        />
    );
};

export default PasswordInput;
