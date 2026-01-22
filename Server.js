const express = require('express');
const dotenv = require('dotenv');
const Connetdb = require('./Config/DB.js');
const User_Model = require('./Model/User_Model.js');
const cors = require("cors");

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(express.json());
 app.use(cors());

Connetdb()


// app.get("/",(req,res)=>{
// res.send("running")
// })

// app.post("/Adarsh",async(req,res)=>{
//    try {
//     const data=new User_Model(req.body)
//     await data.save()
//     res.send({
//         message:"success",
//         adarsh:data
//     })
//    } catch (error) {
//     console.log(error)
//    }


app.get("/",(req,res)=>{
    res.send("running")
})
app.post("/adarsh",async(req,res)=>{
    try {
        const data=new User_Model(req.body)
        await data.save()
        res.send({
            message:"success",
            adarsh:data
        })
    } catch (error) {
        console.log(error)
    }

})
app.get("/userlist",async(req,res)=>{
    try {
        const info =await User_Model.find();
        console.log(info);
        res.send({
            message:"Fetch successfully",
            data:info
        })
        
    } catch (error) {
        console.log(error);
        res.send({
            message:error
        })
        
        
    }
})



app.listen(port, () => {
    console.log(`Server is running on ${port}`);

})


