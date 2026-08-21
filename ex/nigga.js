const express = require('express');
const app = express();
// const fs = require('fs');
app.use(express.text)
app.use(express.json)

app.get('/home', (req,res)=>{
res.send("this is home page")
const data = JSON.parse(fs.readFilesync('data.json', utf-8))
res.send(data)

})
// app.get('/data', (req, res)=>{
    
//     // fs.readFile('data.json', utf-8, (err, data)=>{
//     //    if(err) throw err;
//     //     res.send(data)
//     // })
// })
app.listen(9000, ()=>{
    console.log("localhost is running on port 9000")
})