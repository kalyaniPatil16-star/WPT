const http = require('http');
const url = require('url');
const todos = [
  { id: 1, task: 'Learn Node.js' },
  { id: 2, task: 'Build a server' },
  { id: 3, task: 'Deploy the app' },
  { id: 4, task: 'Create a database' },
];
const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const pathSegments = pathname.split('/').filter(segment => segment !== '');
  res.writeHead(200, { 'Content-Type': 'application/json' });
  if (pathname === '/todos') {
    res.write(JSON.stringify(todos));
  } else if (pathSegments[0] === 'todos' && pathSegments.length === 2) {
    const id = parseInt(pathSegments[1], 10);
    const todo = todos.find(t => t.id === id);
    if (todo) {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.write(`<h1>Task ID: ${todo.id}</h1><p>Task: ${todo.task}</p>`);
    } else {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.write('Todo not found.');
    }
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.write('Not Found');
  }
  res.end();
});
server.listen(8080);