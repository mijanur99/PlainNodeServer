//create a Node.js server native node.js module

const http = require('http'); 
const PORT =3000;
const server = http.createServer((req,res)=>{
    console.log("Request received");
    console.log("Request received for:", req.url);
    // console.log(req);
    // console.log(res);


    if(req.url== '/')
    {
        res.write('Home');
    }
    else if(req.url== '/about')
    {
        res.write('About');
    }
    else{
        res.write('404');
    }
res.end();
});
server.listen(PORT,()=>{
    console.log(`Server is listening on port ${PORT}`);


});
// http: is a built-in module in Node.js that allows you to create HTTP servers and clients.
//http.createServer: method to create an HTTP server
//server.listen: function to start the server and listen on a specific port
