// L'auteur d'un message : son initiale et son login
const Auteur = ({ login, size = "sm" }) => (
    <span className={`auteur auteur--${size}`}>
        <span className="auteur-initiale" aria-hidden="true">{login.charAt(0)}</span>
        <span className="auteur-nom">{login}</span>
    </span>
);

export default Auteur;
