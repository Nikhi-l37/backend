const http = require('http');

const server = http.createServer( ( req,res) =>{
    
    if(req.url === '/'){
        res.write("Welcome to the Home Page");
        res.end();
    }
    else if(req.url === '/about'){
        res.write("Welcome to the About Page");
        res.end();
    }
    else if (req.url === '/contact'){
        res.write("Welcome to the Contact Page"); 
        res.end();  
    }
    else{
        res.write("404 Not Found");
        res.end();
    }
    
});

server.listen(3000,()=>{
    console.log("Server is running on port 3000");
})