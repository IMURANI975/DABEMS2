import express from "express"
import mongoose from "mongoose"
import dotenv from "dotenv"
import cors from "cors"

import supplierRouter from "./routes/suppliersRoutes.js"
import productsRouter from "./routes/productsRoutes.js"
import customersRouter from "./routes/customersRoutes.js"
import salesOrdersRouter from "./routes/salesOrdersRoutes.js"
import usersRouter from "./routes/authRoutes.js"
import reportRouter from "./routes/reportRoutes.js"

dotenv.config()

const app = express()

app.use(express.json())
app.use(cors({
    origin:["http://localhost:5173" , "http://localhost:5174"],
    methods:["GET" , "POST" , "PATCH" , "DELETE"]
}))


app.use("/api/dabems/supplier",supplierRouter)
app.use("/api/dabems/product",productsRouter)
app.use("/api/dabems/customer",customersRouter)
app.use("/api/dabems/saleorder",salesOrdersRouter)
app.use("/api/dabems/user",usersRouter)
app.use("/api/dabems/report",reportRouter)

mongoose.connect(`${process.env.MONGO_URI}`)
 .then(()=>{
    app.listen(process.env.PORT,()=>{
        console.log(`server is running on Port: ${process.env.PORT} && Database connected successfully`)
    })
 })