import { useState } from "react";
import axios from "axios";
import { FiSend } from "react-icons/fi";
import Reply from "./Reply";
import "../styles/ReplyList.css";
import Button from "./ui/Button";

const ReplyList = ({ messageId, initialReplies, onCount }) => {
    const [replies, setReplies] = useState(initialReplies || []);
    const [replyText, setReplyText] = useState("");

    const handleSendReply = async () => {

        if (!replyText.trim()) {
            console.warn("[REPLY] Reponse vide - envoi annule.");
            return;
        }

        console.log(`[REPLY] Envoi d'une reponse au message ${messageId}`);
        console.log("[REPLY] Contenu :", replyText);

        try {
            const res = await axios.post(`http://localhost:3000/api/messages/${messageId}/reply`, {
                content: replyText
            }, { withCredentials: true });

            console.log("[REPLY] Reponse enregistree avec succes :", res.data);

            setReplies([res.data, ...replies]);
            setReplyText("");
            onCount?.(replies.length + 1);
        } catch (err) {
            console.error("[REPLY] Erreur lors de l'envoi de la reponse :", err.response?.data || err.message);
        }
    };

    return (
        <div className="replies">
            {replies.map((reply, i) => (
                // La plus ancienne est la dernière de la liste : c'est elle qui a fait la pole
                <Reply key={reply._id} reply={reply} pole={i === replies.length - 1} />
            ))}

            <form className="reply-form" onSubmit={(e) => { e.preventDefault(); handleSendReply(); }}>
                <input
                    id={`reply_${messageId}`}
                    aria-label="Votre réponse"
                    className="ui-input"
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder={replies.length ? "Votre réponse" : "Pole !"}
                />
                <Button type="submit" aria-label="Envoyer" title="Envoyer" disabled={!replyText.trim()}><FiSend /></Button>
            </form>
        </div>
    );
};

export default ReplyList;
