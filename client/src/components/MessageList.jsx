import Message from "./Message";
import "../styles/MessageList.css";

const MessageList = ({ messages, filtre }) => {

    if (messages.length === 0) {
        return <p className="no-content">{filtre ? "Aucun message ne correspond à votre recherche." : "Aucun message pour l’instant. Lancez la discussion !"}</p>;
    }

    return (
        <div className="message-list">
            {messages.map((msg) => (
                <Message key={msg._id} message={msg} />
            ))}
        </div>
    );
};

export default MessageList;
