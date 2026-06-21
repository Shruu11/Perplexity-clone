import "dotenv/config";
import {testAi} from "./src/services/ai.service.js"
import app from "./src/app.js";
import http from "http"
import connectDB from "./src/config/database.js"
import {initSocket} from "./src/sockets/server.socket.js"


const PORT = process.env.PORT|| 8000;

testAi()

const server = http.createServer(app);
initSocket(server);



connectDB().catch((err)=>{
    console.error("Failed to connect to the database: ", err)
    process.exit(1)

})

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
