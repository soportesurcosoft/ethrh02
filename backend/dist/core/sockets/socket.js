import { Server } from "socket.io";
let io;
export function initializeSocket(server) {
    io = new Server(server, {
        cors: {
            origin: "*"
        }
    });
    io.on("connection", socket => {
        console.log(`Cliente conectado: ${socket.id}`);
        socket.on("disconnect", () => {
            console.log(`Cliente desconectado: ${socket.id}`);
        });
    });
}
export function getIO() {
    if (!io) {
        throw new Error("Socket.IO no inicializado.");
    }
    return io;
}
//# sourceMappingURL=socket.js.map