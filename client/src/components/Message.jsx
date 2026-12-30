import { useState } from "react";
import { FiMessageCircle, FiTrash2 } from "react-icons/fi";
import "../styles/Message.css";
import ReplyList from "./ReplyList";
import Button from "./ui/Button";
import Plaque from "./ui/Plaque";
import { formatDate } from "./ui/dates";

const Message = ({ message, onDelete }) => {
    const [showReplies, setShowReplies] = useState(false);
    const [total, setTotal] = useState(message.replyList?.length || 0);

    const { _id, title, content, date, userLogin } = message;

    return (
        <article className="message-card">
            <header>
                <Plaque>{userLogin || "anonyme"}</Plaque>
                <time dateTime={date}>{formatDate(date)}</time>
            </header>
            <h2>{title || "(Sans titre)"}</h2>
            <p className="message-content">{content || "(Pas de contenu)"}</p>

            {onDelete ? (
                <Button variant="danger" size="sm" onClick={() => onDelete(_id)}>
                    <FiTrash2 aria-hidden="true" /> Supprimer
                </Button>
            ) : (
                <Button variant="ghost" size="sm" className="reply-toggle" aria-expanded={showReplies} onClick={() => setShowReplies(!showReplies)}>
                    <FiMessageCircle aria-hidden="true" />
                    {total === 0 ? "Faire la pole" : total === 1 ? "1 réponse" : `${total} réponses`}
                </Button>
            )}

            {showReplies && (
                <ReplyList messageId={_id} initialReplies={message.replyList} onCount={setTotal} />
            )}
        </article>
    );
};

export default Message;
