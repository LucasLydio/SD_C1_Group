const { createServer } = require("./app");

const server = createServer();

const HOST = "127.0.0.1";
const PORT = 3000;
server.listen(PORT, HOST, () => {
  console.log(`Backend running at http://${HOST}:${PORT} (POST /login)`);
});
