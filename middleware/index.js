const express = require('express');
const middleware = require('./index2');
const app = express();
const PORT= 8000;

//inbuilt middleware
// app.use(express.json())
// app.use(express.text())

// app.post('/sendData',(req,res)=>{
//     res.send(req.body)              
//     console.log(req.body)
// })

//Application Level middleware
app.use(middleware)

app.get('/home',(res,req)=>{
    res.send("This is a home page")
    console.log('this is a home page')
})
app.get('/contact',(res,req)=>{
    res.send("This is a home page")
    console.log('this is a home page')
})
app.get('/home',(res,req)=>{
    res.send("This is a home page")
    console.log('this is a home page')
})

app.listen(PORT,()=>{
    console.log(`Server is running at port ${PORT}`)
})