const express = require("express") ; 
const authMiddleware = require("./middleware")
const jwt = require("jsonwebtoken")

const app = express(); 
app.use(express.json())


app.post('/signup' , (req, res) => {
    const username = req.body.username ; 
    const passwd = req.body.passwd ; 

    let userExists = users.find(u => u.username === username ); 

    if(userExists){
        return res.status(400).json({
            msg: "user already exists"
        })
    }

    users.push({
        username:username , 
        passwd : passwd , 
        userId : CURRENT_USER_ID

    })
    
    res.status(201).json({
        msg: "created successfully", 
        userId : CURRENT_USER_ID , 
    })

    CURRENT_USER_ID++ ; 
})







let CURRENT_USER_ID = 1 ; 
let CURRENT_TODO_ID =  1 ; 


let users = []
let todos = []



app.post('/login' , ( req, res) => {
    const username = req.body.username ; 
    const passwd = req.body.passwd ; 


    if(!username || !passwd){
        res.status(401).json({
            msg: "username and password required"
        })
    }

    const user = users.find(u => u.username === username); 

    if(!user){
        return  res.status(401).json({
            msg: "user doesn't exist"
        })
    }

    if(user.passwd != passwd){
        res.status(401).json({
            msg: "wrong password entered"
        })
    }

    const token = jwt.sign({
        userId : user.userId ,   
    },  "srivtx_super_secret")

    res.status(200).json({
        msg: "login successful", 
        token
    })


})


app.get('/' , (req , res) => {
    res.send("server is running")
 }) 


app.post('/todo'  , authMiddleware , (req, res) => {
    const userId = req.userId ; 
    const title = req.body.title ; 
    const description = req.body.description ;

    todos.push({
        userId , 
        title , 
        description , 
        id : CURRENT_TODO_ID++  , 
    })

    res.json({
        msg : "todo made"
    })
    
})


app.get('/todos', authMiddleware ,  ( req , res) => {
    const userId = parseInt(req.userId); 
    const userTodos = todos.filter(t => t.userId === userId); 
    res.json({
        todos : userTodos  
    })
})

app.delete('/todo/:todoId' , authMiddleware , ( req, res) => {
    const userId = req.userId ; 
    const id = parseInt(req.params.todoId); 

    let doesUserOwnTodo = todos.find(t => t.userId === userId && t.id === id); 
    if (doesUserOwnTodo){
        todos = todos.filter (t => t.id != id); 
        res.json({
            msg : "todo deleted"
        })
    }else {
        res.status(403).json({
            msg : "either todo doesn't exist or not yours"
        })
    }

})
app.listen(5001);