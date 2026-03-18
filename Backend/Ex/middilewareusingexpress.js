const express = require('express');
const app = express();  

app.use((req,res,next)=>{
    console.log("Middleware executed");
    // next();
});

app.get('/',(req,res)=>{
    res.send("Welcome to the Home page");
    res.end();
}); 

app.listen(3000,()=>{       
    console.log("server is running on port 3000");
});