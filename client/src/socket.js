import { io } from "socket.io-client";

const socket = io("https://road-asthetic-backend.onrender.com");

export default socket;