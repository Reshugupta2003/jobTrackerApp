import express from "express";
import cors from "cors";
import cookiesParser from "cookie-parser";

const app = express();

app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true
}));

app.use(express.json({limit: "16kb"}));
app.use(express.urlencoded({extended: true, limit: "16kb"}));
app.use(express.static("public"));
app.use(cookiesParser());

// import routes

// routes declaration 


export {app};
/*
 express.xyz : means in-build middleware

1. express.json({limit: "16kb"} :  built-in Express.js middleware that parses incoming JSON payloads and rejects any request body larger than 16 kilobytes.

2. express.urlencoded({extended: true, limit: "16kb"}) : used to parse incoming request bodies formatted as URL-encoded data 
   extended: true -> llows you to parse nested objects and arrays.

3. express.static("public") : serving static assets—like HTML, CSS, client-side JavaScript, and images—directly from a public folder without writing individual routes for each file.

4. cookieParser() :  parse incoming HTTP Cookie headers into a readable JavaScript object.

5. app.use(path, callback) : path - optional
*/