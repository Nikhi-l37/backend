const express = require('express');

const app = express();

app.get('/',(req,res)=>{
    res.send("Welcome to the Home page");
    res.end();
});

app.get('/about',(req,res)=>{
    res.send("Welcome to the About page");  
});

app.get('/contact',(req,res)=>{
    res.send("Welcome to the Contact page");    
})

app.use((req,res)=>{
    res.status(404).send("404 Not Found");
})

app.listen(3000,()=>{
    console.log("server is running on port 3000");  
});