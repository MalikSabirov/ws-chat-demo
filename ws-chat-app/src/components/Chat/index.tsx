import { useChat } from "../hooks/useChat";

const Chat = () => {
    const {
        messages,
        message,
        setMessage,
        sendMessage,
        handleInputKeyPress
    } = useChat();

    return (
        <div className="chatContainer">
            <div className="messages">
                {messages.map((msg, index) => (
                    <div key={index}>{msg}</div>
                ))}
            </div>
            <div className="inputRow">
                <input
                    className="input"
                    name="message"
                    type="text"
                    value={message}
                    placeholder="message"
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={handleInputKeyPress}
                />
                <button className="button" onClick={sendMessage}>Отправить</button>
            </div>
        </div>
    );
};

export default Chat;