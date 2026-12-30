// Une plaque d'immatriculation française avec le login de l'utilisateur
const Plaque = ({ children, size = "sm" }) => (
    <span className={`plaque plaque--${size}`}>
        <span className="plaque-pays" aria-hidden="true">F</span>
        <span className="plaque-texte">{children}</span>
        <span className="plaque-dept" aria-hidden="true" />
    </span>
);

export default Plaque;
