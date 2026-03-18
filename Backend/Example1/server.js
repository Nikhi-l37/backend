require('dotenv').config();
const express = require('express');
const app = express();
const userroutes = require('./router/userroutes');
const cookieParser = require('cookie-parser');


app.use(express.json());
app.use(cookieParser());

app.use('/nikhil', userroutes);


app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        message: "Something went wrong",
        error: err.message
    });
});

// const PORT = 5000;
app.listen(process.env.PORT || 5000, ()=>{
    console.log(`Server is running on port ${process.env.PORT}`);
}); 

