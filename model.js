const mongoose = require("mongoose")
mongoose.connect("mongodb+srv://<username>:<passwd>@cluster0.dowesi2.mongodb.net/?appName=Cluster0")

console.log("connected to db")
const userSchema = new mongoose.Schema({
    username : String, 
    passwd : String , 
})

const todoSchema = new mongoose.Schema({
    title : String , 
    description : String , 
    userId: mongoose.Schema.Types.ObjectId,
})

const userModel = mongoose.model("users",userSchema); 
const todoModel = mongoose.model("todos", todoSchema); 



module.exports = {
    userModel: userModel,
    todoModel: todoModel
}

