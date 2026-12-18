import { io } from "socket.io-client";

const url = "https://p2pclouds.up.railway.app";
const tokens = [
  "p2pclouds",
  "P2PClouds",
  "p2pclouds123",
  "p2p",
  "123456",
  "secret",
  "learn",
  "classroom",
  "socket",
  "chatup",
  "admin",
  "token",
  "token123",
  "mytoken",
  "saylani",
  "smit",
  "zeeshan",
  "password",
  "1234",
  "12345",
  "auth",
  "public",
  "demo",
  "test",
];

for (const token of tokens) {
  const result = await new Promise((resolve) => {
    const socket = io(url, {
      transports: ["polling"],
      reconnection: false,
      timeout: 4000,
      query: { token },
    });
    const timer = setTimeout(() => {
      socket.close();
      resolve("timeout");
    }, 4500);
    socket.on("connect", () => {
      clearTimeout(timer);
      socket.close();
      resolve("CONNECTED");
    });
    socket.on("connect_error", (e) => {
      clearTimeout(timer);
      socket.close();
      resolve(e.message);
    });
  });
  console.log(token, "->", result);
  if (result === "CONNECTED") break;
}
process.exit(0);
