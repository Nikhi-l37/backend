const http = require('http');

const server = http.createServer((req, res) => {

    if (req.method === "POST") {
        res.write("This is POST request ");
        res.end();
    }

    else if (req.method === "GET") {
        res.write("This is GET request ");
        res.end();
    }

});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});
