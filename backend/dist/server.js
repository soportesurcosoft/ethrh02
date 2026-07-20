import http from "http";
import { startOracle } from "./modules/oracle/oracle.engine.js";
import app from "./app.js";
import { env } from "./core/config/env.js";
import { initializeSocket } from "./core/sockets/socket.js";
import { startNetworks } from "./networks/network.manager.js";
const server = http.createServer(app);
initializeSocket(server);
server.listen(env.PORT, async () => {
    console.clear();
    console.log("=================================");
    console.log("ETH TRADER PRO");
    console.log("=================================");
    console.log(`Servidor: ${env.PORT}`);
    await startOracle();
    await startNetworks();
});
//# sourceMappingURL=server.js.map