import { createServer } from "http";
import { Server } from "socket.io";

const port = Number(process.env.SOCKET_PORT ?? 3001);
const httpServer = createServer();
const io = new Server(httpServer, {
  cors: {
    origin: process.env.NEXTAUTH_URL ?? "http://localhost:3000",
    credentials: true
  }
});

io.on("connection", (socket) => {
  socket.on("room:join", ({ roomCode, user }) => {
    socket.join(roomCode);
    io.to(roomCode).emit("presence:joined", { id: socket.id, user, joinedAt: new Date().toISOString() });
  });

  socket.on("room:message", ({ roomCode, message }) => {
    io.to(roomCode).emit("room:message", { ...message, createdAt: new Date().toISOString() });
  });

  socket.on("room:announcement", ({ roomCode, announcement }) => {
    io.to(roomCode).emit("room:announcement", { announcement, createdAt: new Date().toISOString() });
  });

  socket.on("room:raise-hand", ({ roomCode, user }) => {
    io.to(roomCode).emit("room:raise-hand", { user, createdAt: new Date().toISOString() });
  });

  socket.on("room:moderation", ({ roomCode, action, targetUserId }) => {
    io.to(roomCode).emit("room:moderation", { action, targetUserId, createdAt: new Date().toISOString() });
  });
});

httpServer.listen(port, () => {
  console.log(`EduChess Socket.IO server listening on http://localhost:${port}`);
});
