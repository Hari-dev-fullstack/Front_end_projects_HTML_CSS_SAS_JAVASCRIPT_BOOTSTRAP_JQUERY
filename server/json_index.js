var http = require("http");
var app = http.createServer(function (request, response) {
    response.writeHead(200, {
        'content-type': 'application/json'
    });
    response.write(JSON.stringify({ "Name": "TV", "Price": "5320.00" }));
    response.end(); // <- missing in your version!
});

app.listen(8080);
console.log(`Server Started: http://127.0.0.1:8080`);

