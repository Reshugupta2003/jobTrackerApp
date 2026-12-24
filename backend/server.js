import  dotenv from "dotenv";
import connectDB from "./db/index.js";
import {app} from "./app.js"

dotenv.config({
  path: "./.env"
})

// DB Connection
connectDB()
.then(() => {
  app.on("error", (err) => {
    console.log("Error : ", err);
  })

  app.listen(process.env.PORT || 5000, () => {
   console.log(`App is listening on port ${process. env.PORT}`);
  })
})
.catch((err) => {
  console.log("MongoDB connection failed : ", err);
})

{/*
1. Data Flow: First env configure with system then establish DB connection, now main process start - Frontend
              send the request object, "app = express()" - it enhanch this request and create new object in 
              app variable, After it Application level middleware(express.static, cookiesParse etc) run and 
              modify more to app object, After it on specific URL and run some route specific middleware then
              it run actul Business loginc(controller) and send res.status.json to frontend. 
*/}