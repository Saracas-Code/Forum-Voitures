import Message from "./Message";
import Reply from "./Reply";

const UserActivity = ({ userMessages, userReplies, handleDeleteMessage, handleDeleteReply }) => (
    <div className="user-messages">
        <h2>Mes messages</h2>
        {userMessages.length > 0 ? (
            userMessages.map((msg) => (
                <Message key={msg._id} message={msg} onDelete={handleDeleteMessage} />
            ))
        ) : (
            <p className="no-content">Vous n’avez rien publié pour l’instant.</p>
        )}

        <h2>Mes réponses</h2>
        {userReplies.length > 0 ? (
            userReplies.map((rep) => (
                <Reply key={rep._id} reply={rep} onDelete={handleDeleteReply} />
            ))
        ) : (
            <p className="no-content">Vous n’avez répondu à personne pour l’instant.</p>
        )}
    </div>
);

export default UserActivity;
