//create a server we need a http libabry so i declare below 
var http = require("http");
// const { console } = require("inspector");
/* configure the server and import the module, so it is client side server so i'm using the application app variable and createServer() method
is using to create the server and so every server has a call back function and which accept the 2 parameters as request and response 
request is fetech the information from client side and response will send the details to client, so here to return the response will 
handle the 2 more methods one is writeHead() it accept the 2 parameters one is request and another is content type(here we use the mime type of the file)
and write() it return what we need to send*/
var app = http.createServer(function (request, response) {
    response.writeHead(200, {
        'content-type': 'text/html'
    });
    response.write(`<h2>Welcome to NodeJs</h2>`);
    response.end(); // <- missing in your version!
});

app.listen(8080);
console.log(`Server Started: http://127.0.0.1:8080`);

