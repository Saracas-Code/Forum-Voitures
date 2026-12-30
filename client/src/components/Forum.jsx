// Forum.jsx
import { useState, useEffect } from "react";
import axios from "axios";
import { FiEdit3 } from "react-icons/fi";
import "../styles/Forum.css";
import MessageList from "./MessageList";
import Button from "./ui/Button";

const Forum = ({ isPrivateView, filters  }) => {

  const [messages, setMessages] = useState(null); // null tant que le serveur n'a pas répondu
  const [newContent, setNewContent] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [ouvert, setOuvert] = useState(false);

  // Cargar mensajes desde la BD cada vez que cambia el modo
  useEffect(() => {
    const params = { private: isPrivateView }; // importante: siempre incluir private

    if (filters.author) params.userLogin = filters.author;
    if (filters.keyword) params.keyword = filters.keyword;
    if (filters.startDate) params.startDate = filters.startDate;
    if (filters.endDate) params.endDate = filters.endDate;

    console.log("[MESSAGES] Chargement des messages avec filtres :", params);

    axios.get("http://localhost:3000/api/messages", {
      params,
      withCredentials: true,
    })
      .then((res) => {
        setMessages(res.data);
        console.log(`[MESSAGES] ${res.data.length} message(s) reçu(s) du serveur.`);
      })
      .catch((error) => {
        console.error("[MESSAGES] Erreur lors du chargement :", error.message);
      });
  }, [filters, isPrivateView]); // dispara cuando cambia el filtro o el modo


  // Añadir nuevo mensaje
  const handleAddMessage = () => {

    if (!newContent.trim() || !newTitle.trim()) return;

    console.log("[MESSAGES] Tentative d'ajout d'un message :", { title: newTitle, isPrivate: isPrivateView });

    axios.post("http://localhost:3000/api/messages", {
      title: newTitle,
      content: newContent,
      isPrivate: isPrivateView // ← muy importante
    }, { withCredentials: true })
    .then(res => {
      console.log("[MESSAGES] Message ajouté avec succès :", res.data);
      setMessages((prev) => [res.data, ...(prev || [])]);
      setNewContent("");
      setNewTitle("");
      setOuvert(false);
    })
    .catch((error) => {
      console.error("[MESSAGES] Erreur lors de l'envoi du message :", error.response?.data || error.message);
    });
  };

  const annuler = () => {
    setNewTitle("");
    setNewContent("");
    setOuvert(false);
  };

  return (
    <div className="forum">
      {ouvert ? (
        <form className="composer" onSubmit={(e) => { e.preventDefault(); handleAddMessage(); }}>
          <input
            className="composer-titre"
            aria-label="Titre"
            placeholder="Titre"
            autoFocus
            value={newTitle}
            maxLength={100}
            onChange={(e) => setNewTitle(e.target.value)}
          />
          <textarea
            aria-label="Message"
            placeholder="Avec ou sans rapport avec les voitures"
            rows={3}
            value={newContent}
            maxLength={1000}
            onChange={(e) => setNewContent(e.target.value)}
          />
          <div className="composer-actions">
            <small>{newContent.length}/1000</small>
            <Button type="button" variant="ghost" size="sm" onClick={annuler}>Annuler</Button>
            <Button type="submit" size="sm" disabled={!newTitle.trim() || !newContent.trim()}>Publier</Button>
          </div>
        </form>
      ) : (
        <button type="button" className="composer composer--ferme" onClick={() => setOuvert(true)}>
          <span>Raconte-nous tout, shur</span>
          <FiEdit3 aria-hidden="true" />
        </button>
      )}

      {messages && <MessageList messages={messages} filtre={Object.values(filters).some(Boolean)} />}
    </div>
  );
};

export default Forum;
