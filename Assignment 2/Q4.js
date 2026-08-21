const http = require('http');
const server = http.createServer((req,res)=>{
    if(req.url=="/"){
        res.write("Welcome to Home Page");
        res.end();
        }
    else if(req.url=="/about"){
        res.write("About us");
        res.end();
        }
    else if(req.url=="/contact"){
        res.write("Contact Information");
        res.end();
    }
    else if(req.url=="/services"){
        res.write("Our Services");
        res.end();
    }else{
        res.write("404 - Page Not Found");
        res.end();
    }
})
server.listen(3000,()=>{
    console.log("Server is running at local host 3000")
})