const express = require("express") ; 
const authMiddleware = require("./middleware")
const jwt = require("jsonwebtoken")
const {userModel, todoModel}  = require("./model")
const app = express(); 
app.use(express.json())


app.post('/signup' ,async(req, res) => {
    const username = req.body.username ; 
    const passwd = req.body.passwd ; 

    let userExists =  await userModel.findOne({username : username })

    if(userExists){
        return res.status(400).json({
            msg: "user already exists"
        })
    }

    const newUser = await userModel.create({
        username :username , 
        passwd : passwd 
    })
    
    res.status(201).json({
        msg: "created successfully", 
        userId : newUser._id , 
    })

})



app.post('/login' , async( req, res) => {
    const username = req.body.username ; 
    const passwd = req.body.passwd ; 


    if(!username || !passwd){
        return res.status(401).json({
           msg: "username and password required"
        })
    }

    const user = await userModel.findOne({
        username : username 
    })

    if(!user){
        return  res.status(401).json({
            msg: "user doesn't exist"
        })
    }

    if(user.passwd != passwd){
        return res.status(401).json({
            msg: "wrong password entered"
        })
    }

    const token = jwt.sign({
        userId : user._id ,   
    },  "srivtx_super_secret")

    res.status(200).json({
        msg: "login successful", 
        token
    })
})


app.get('/' , (req , res) => {
    res.send("server is running")
 }) 


app.post('/todo'  , authMiddleware , async(req, res) => {
    const userId = req.userId ; 
    const title = req.body.title ; 
    const description = req.body.description ;

    const newTodo =  await todoModel.create({
        userId : userId , 
        title : title , 
        description : description 
    })
    
    res.json({
        msg : "todo made ", 
        todo : newTodo
    })

    
})


app.get('/todos', authMiddleware ,  async( req , res) => {
    const userId =  req.userId ; 
    const userTodos  = await todoModel.find({
        userId : userId
    })

    res.json({
        todos : userTodos  
    })
})

app.delete('/todo/:todoId' , authMiddleware , async( req, res) => {
    const userId = req.userId ; 
    const id =  req.params.todoId ; 


    let doesUserOwnTodo = await todoModel.findOneAndDelete({
        userId : userId , 
        _id : id 
    })

    if (doesUserOwnTodo){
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