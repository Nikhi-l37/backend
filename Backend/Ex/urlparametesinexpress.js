const express = require('express');

const app = express();

// URL parameter

app.get('/user/:id', (req, res) => {

    const id = req.params.id;
    
    res.send("User ID is: " + id);
    console.log("User ID is: ",id);
});

app.get('/search', (req, res) => {

    const name = req.query.name;
    const age = req.query.age;

    res.send("User name is: " + name + " and age is: " + age);
    console.log("User name is: ",name," and age is: ",age);
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});