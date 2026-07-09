const http = require("http") ;
const fs = require("fs") ;
const url = require("url") ;
const myserver = http.createServer((request,response)=>{

//const myurl = url.parse(request.url) ; using this is not ideal
const myurl = new URL(request.url, `http://${request.headers.host}`);
const log = `${Date.now()} Request received to the server on the path : ${myurl.pathname} \n ` ;
const query = Object.fromEntries(myurl.searchParams);


fs.appendFile("./logger.txt" , log , (err, data)=>{
  console.log(myurl) ;
     if (err) {
            response.end("Error logging request");
            return;
        }


   switch(myurl.pathname)
   {
    case "/" :
    {
        response.end( `Hello`) ;
        break ;
    }
    case "/about" :
        response.end(`About ${query.name}`) ;
        break
    default :
        response.end("404 not found") ;

   }

}) 

//req.url give the url of the request , but it is not parsed ,ie it cannot differentiate between path and the query parameters


})


myserver.listen(8000 , ()=> console.log("Server started successfully")) ;