import http from "node:http";
import { Server } from "socket.io";
import { app } from "./app.js";
import { env } from "./config/env.js";
import { registerConsultationSockets } from "./realtime/consultation.socket.js";
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: env.FRONTEND_URL, credentials: true } });
registerConsultationSockets(io);
server.listen(env.PORT, () => console.log(`VetPetCare API listening on ${env.PORT}`));
