const http = require("http") ;
const fs = require("fs") ;

const myserver = http.createServer((request,response)=>{


const log = `${Date.now()} Request recieved to the server \n ` ;
fs.appendFile("./logger.txt" , log , (err, data)=>{
    response.end("Hello from the server") ; 
}) 



})


myserver.listen(8000 , ()=> console.log("Server started successfully")) ;