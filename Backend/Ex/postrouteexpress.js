const express = require('express');
const app = express();

app.use(express.json());

app.post('/login',(req,res)=>{

    const name = req.body.username;
    const password = req.body.password;

    console.log("username is ",name);
    console.log("password is ",password);

    res.send("Data is successfully recived");


});

app.listen(3000,()=>{
    console.log("server is running at 3000");
});
