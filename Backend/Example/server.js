const express = require('express');
const app = express();

const userroutes = require('./router/userRoutes');
app.use(express.json());
app.use('/nikhil',userroutes);

app.listen(3000,()=>{
    console.log("server is running on port 3000");      
});