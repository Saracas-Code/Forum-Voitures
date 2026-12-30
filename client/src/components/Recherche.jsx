import { useState } from "react";
import { FiSearch, FiSliders } from "react-icons/fi";
import Button from "./ui/Button";
import TextInput from "./ui/TextInput";
import "../styles/Recherche.css";

const VIDE = { author: "", keyword: "", startDate: "", endDate: "" };

const Recherche = ({ onSearch }) => {
    const [champs, setChamps] = useState(VIDE);
    const [ouvert, setOuvert] = useState(false);

    const actifs = [champs.author, champs.startDate, champs.endDate].filter(Boolean).length;
    const changer = (nom) => (e) => setChamps({ ...champs, [nom]: e.target.value });

    const handleSearch = (e) => {
        e.preventDefault();
        onSearch(champs);
        setOuvert(false);
    };

    const handleReset = () => {
        setChamps(VIDE);
        onSearch({}); // Limpia los filtros en el padre
        setOuvert(false);
    };

    return (
        <form className="recherche" role="search" onSubmit={handleSearch}>
            <div className="recherche-barre">
                <FiSearch aria-hidden="true" />
                <input type="search" aria-label="Rechercher un mot-clé" placeholder="Rechercher" value={champs.keyword} onChange={changer("keyword")} />
                <button type="button" className="ui-icon-button" aria-expanded={ouvert} aria-label="Filtres" title="Filtres" onClick={() => setOuvert(!ouvert)}>
                    <FiSliders />
                    {actifs > 0 && <span className="nav-total">{actifs}</span>}
                </button>
            </div>

            {ouvert && (
                <div className="recherche-filtres">
                    <TextInput id="filtre_auteur" label="Auteur" value={champs.author} onChange={changer("author")} />
                    <TextInput id="filtre_debut" label="Du" type="date" value={champs.startDate} onChange={changer("startDate")} />
                    <TextInput id="filtre_fin" label="Au" type="date" value={champs.endDate} onChange={changer("endDate")} />
                    <div className="recherche-actions">
                        <Button type="button" variant="secondary" size="sm" onClick={handleReset}>Réinitialiser</Button>
                        <Button type="submit" size="sm">Chercher</Button>
                    </div>
                </div>
            )}
        </form>
    );
};

export default Recherche;
