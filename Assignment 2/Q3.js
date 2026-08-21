const http = require("http");
const fs = require('fs')

const server = http.createServer((req, res) => {
  if (req.url == "/student") {
    const data = fs.readFileSync('./object.json','utf-8')
    res.write(data);
    res.end()
  }
  else{
    res.write("404 - Page Not Found")
    res.end()
  }
});
server.listen(1500,()=>{
    console.log("Server is running at local host 1500")
})
