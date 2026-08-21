const http = require('http')
const server =  http.createServer((req,res)=>{
   if(req.url == "/home"){
    res.write("This is home page")
    res.end() 
   }else if (req.url == "/blogs"){
    res.write("This is blogs page")
    res.end()
   }else if (req.url == "/contact"){
    res.write("This is contact page")
    res.end()
   }else if (req.url == "/data"){
    const data = require("./data.json")
    res.write(JSON.stringify(data))
    res.end()
   }else if (req.url== "/sendData" && req.method === "POST"){
    res.end("This is sendData page")
    let str = ""
    req.on('data', (chunk)=>{
      str += chunk
    })
    req.on('end',()=>{
      console.log(str)
    })
   }else if (req.url === "readDATA" && req.method === "GET"){
    const data = require("./data.json")
    res.write(JSON.stringify(data))
    res.end()
   }

})
server.listen(8000,()=>{
console.log("Server is running on port 8000")
})
