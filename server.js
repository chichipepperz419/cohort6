const express = require('express');

const app = express();

const studentInfo = [
    {name: "Alice", age: 20, grade: "A" },
    {name: "Bob", age: 21, grade: "B"},
    {name: "Charlie", age: 22, grade: "C"}
]

app.get("/all-data", (req , res)=>{
    res.json(studentInfo[2])
})

app.get('/', function(req, res){
    res.send('hello,world! welcome to Express.js');
});

app.get("/about" , (request , response)=>{
    response.send("this is about page")
})

app.get("/contact" , (request , response)=>{
    response.send("this is contact page")
})

app.listen(3000, function(){
    console.log('server is up and running');
});