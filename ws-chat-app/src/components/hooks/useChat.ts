import { useEffect, useState, useCallback, type KeyboardEvent } from 'react';
import io from 'socket.io-client';

const SOCKET_URL = 'http://localhost:8080';

export function useChat() {
    const [socket] = useState(() => io(SOCKET_URL, {
      autoConnect: false
    }));
    const [message, setMessage] = useState('');
    const [messages, setMessages] = useState<string[]>([]);

    useEffect(() => {
        socket.connect();

        const handleMessage = (msg: string) => {
          setMessages((prevMessages) => [...prevMessages, msg]);
        };

        socket.on('message', handleMessage);

        return () => {
            socket.off('message', handleMessage);
            socket.disconnect();
        };
    }, [socket]);

    const sendMessage = useCallback(() => {
        if (message) {
          socket.emit('message', message);
          setMessage('');
        }
    }, [message, socket]);

    const handleInputKeyPress = useCallback((e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    }, [sendMessage]);

    return {
        messages,
        message,
        setMessage,
        sendMessage,
        handleInputKeyPress
    };
}