const http = require('http');
const url = require('url');
const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const queryData = parsedUrl.query;
    const fName = queryData.fName;
    res.writeHead(200, { 'Content-Type': 'text/html' });
    if (fName) {
        res.write(`<h1>Hello ${fName}</h1>`);
    } else {
        res.write('<h1>Hello Guest! Please provide a name in the URL.</h1>');
    }
    res.end();
});
server.listen(8080);