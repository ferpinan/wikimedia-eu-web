import {useEffect, useState} from 'react';
import {Client} from '@stomp/stompjs';

function useWebSocket() {
    const [mensajes, setMensajes] = useState({
        articleRanking: [],
        editCount: 0,
        recentArticles: [],
        userRanking: []
    });

    useEffect(() => {
        const client = new Client({
            brokerURL: 'wss://ferpinan.eus/stats-ws',
            // brokerURL: 'ws://ferpinan:8090/stats-ws',
            reconnectDelay: 5000,
        });

        client.onConnect = () => {
            client.subscribe('/topic/daily-stats', (msg) => {
                const data = JSON.parse(msg.body);
                // console.log(data);
                setMensajes(prev => data);
            });
        };

        client.activate();

        return () => {
            client.deactivate();
        };
    }, []);

    return mensajes;
}

export default useWebSocket;