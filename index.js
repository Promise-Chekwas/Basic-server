const http = require("http")
const port = 4000;
const server = http.createServer((req, res)=>{
    res.setHeader("content-type", "text/html")
    if (req.url === "/"){
        res.write("<h1>nothing to display</h1>")
    }else if (req.url === "/about"){
        res.write("<h1>welcome to my about page</h1>")
    }else if (req.url === "/help"){
        res.write("<h1>welcome to my help page</h1>")
    }else{
        res.statusCode = 404
        res.write("<h1>Page Not Found</h1>")
    }
};

server.listen(port, ()=>{
    console.log("server is running om port 4000")

})