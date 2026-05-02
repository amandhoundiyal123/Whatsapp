import { io } from "socket.io-client";

const socket = io("https://abc123.ngrok-free.app", {
  autoConnect: false, // we connect manually after login
});

export default socket;
