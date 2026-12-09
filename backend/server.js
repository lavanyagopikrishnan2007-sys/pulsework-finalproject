import dotenv from "dotenv/config";
import {createServer} from "node:http";
import {Server} from "socket.io";
import socketAuth from "./middleware/socketAuth.js";

//dotenv.config();

import app from "./app.js";
import connectDB from "./config/db.js";

const PORT = process.env.PORT || 5000 ;

// Create http server
const server = createServer(app);

//Attach Socket.Io to the HTTP Server
const io = new Server(server,{
    cors:{
        origin:process.env.CLIENT_URL,  
        credentials:true
    }
});

//check JWT before allowing connection
io.use(socketAuth);

//When frontned connects
//on-> event Listener
//(socket)->object
io.on("connection",(socket)=>{
    console.log("User connected:",socket.id);

    //When frontend diconnects
    socket.on("disconnect",()=>{
        console.log("User Dissconected");
    });
});

//Start backend
async function startServer() {
    await connectDB();
    server.listen(PORT, "0.0.0.0", () => {
        console.log(`Server is running on port ${PORT}`);
    });
}
startServer();
