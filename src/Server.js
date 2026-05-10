import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import videoRoutes from "../src/routes/videoRoutes.js"

dotenv.config()

const app = express()

app.use(cors())

app.use(express.json())

app.use("/api", videoRoutes)
app.use((req, res, next) => {
  console.log("HIT:", req.method, req.url)
  next()
})
const PORT =  8080

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`)
})