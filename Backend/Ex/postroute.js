const http = require('http');

const server = http.createServer( (req,res) =>{

    if(req.method === "POST"){

        let body = "";

        req.on("data", (chunk) =>{
            body += chunk.toString();
        });

        req.on("end",()=>{
            const parsedData = JSON.parse(body);
           console.log(parsedData.name);

            res.write("Data recived successfully");
            res.end();
        });
    }

     else {
        res.write("Send POST request");
        res.end();
    }

});

server.listen(3000,()=>{
    console.log("Server is running on port 3000");
});