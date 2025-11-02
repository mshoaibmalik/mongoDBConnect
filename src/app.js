import express from "express";
import mongoose from "mongoose";
import 'dotenv/config'


const app = express()

const port = 3000

let url = process.env.DBconnection

mongoose.connect(url).then(()=>{
    console.log("DB Connected");
}).catch((error)=>{
    console.log("DB Connection Error")
    console.error(error)
})

app.listen(port, () => {
    console.log(`listening on port: ${port}`)

})

