import express from "express";
import http from "http";
import {Server } from "socket.io";
import dotenv from 'dotenv'


import routes from "./routes/AuthRoute.js";
import connectDB from "./db/db.js";

dotenv.config();
const app = express();
app.use(express.json());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});


io.on("connection", (socket) => {
  console.log("Socket connected:", socket.id);

  socket.on("disconnect", () => {
    console.log("Socket disconnected:", socket.id);
  });
});

app.use("/api", routes);
connectDB();

const Port = process.env.PORT;

app.listen(Port, () => {
  console.log(`Listening at port ${Port}`);
});
