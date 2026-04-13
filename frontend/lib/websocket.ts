export const connectWS = (onMessage: (data: any) => void) => {
  const ws = new WebSocket("ws://127.0.0.1:8000/ws/prices");

  ws.onmessage = (event) => {
    const data = JSON.parse(event.data);
    onMessage(data);
  };

  ws.onclose = () => {
    console.log("Reconnecting...");
    setTimeout(() => connectWS(onMessage), 2000);
  };

  return ws;
};