const express
    = require('express');

const app = express();

function checker(req,res,next){

    const id = true;

    if(id){
        next();
    }
    else{
        res.status(401).send("Unauthorized");
        console.log("Unauthorized");
    }
};

app.get('/',checker,(req,res)=>{
    res.send("Welcome to the Home page");
    console.log("authorized");
    res.end();
});

app.listen(3000,()=>{
    console.log("server is running on port 3000");
});