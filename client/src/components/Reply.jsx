import { FiTrash2 } from "react-icons/fi";
import "../styles/Reply.css";
import Button from "./ui/Button";
import Plaque from "./ui/Plaque";
import { formatDate } from "./ui/dates";

const Reply = ({ reply, onDelete, pole }) => {
    if (!reply) return null;

    return (
        <div className="reply">
            <header>
                <Plaque>{reply.userLogin || "inconnu"}</Plaque>
                <time dateTime={reply.date}>{formatDate(reply.date)}</time>
                {pole && <span className="pole">Pole</span>}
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
