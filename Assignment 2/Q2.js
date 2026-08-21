const http = require('http');
const server = http.createServer((req,res)=>{
    if(req.url=='/student'){
        res.write(`---------------------------------------

    Student Portal

---------------------------------------

Name: John Doe

Course: Full Stack Development

College: XYZ College

Welcome to our Node.js application.`)
        res.end();
    }
    else{
        res.write("error 404 page not found")
        res.end();
    }
});
server.listen(2000,()=>{
    console.log("Server is running at host 2000")
})
