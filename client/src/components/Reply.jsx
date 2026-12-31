import { FiTrash2 } from "react-icons/fi";
import "../styles/Reply.css";
import Button from "./ui/Button";
import Auteur from "./ui/Auteur";
import { formatDate } from "./ui/dates";

const Reply = ({ reply, onDelete }) => {
    if (!reply) return null;

    return (
        <div className="reply">
            <header>
                <Auteur login={reply.userLogin || "inconnu"} />
                <time dateTime={reply.date}>{formatDate(reply.date)}</time>
            </header>
            {onDelete && <p className="reply-info">En réponse à « {reply.messageTitle} »</p>}
            <p>{reply.content || "(Pas de contenu)"}</p>

            {onDelete && (
                <Button variant="danger" size="sm" onClick={() => onDelete(reply.messageId, reply._id)}>
                    <FiTrash2 aria-hidden="true" /> Supprimer
                </Button>
            )}
        </div>
    );
};

export default Reply;
