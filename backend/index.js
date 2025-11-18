const express = require("express")
const app = express();

var username = "ravi"
var password =123

app.use(express.urlencoded({extended:true}))

app.post("/login",function(req,res)
{ 

    if (req.body.username === username&& req.body.password==password)
         {
        res.send("Login Successful")
    }
     else {
        res.send("Login Failed")
        
    }

})

app.listen(3000,function(){
    console.log("Server Started...");
    
})
