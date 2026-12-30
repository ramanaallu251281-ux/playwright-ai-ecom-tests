import { createReadStream } from 'node:fs';
import { createServer } from 'node:http';
import { resolve } from 'node:path';

const root = resolve(process.cwd(), 'public');
const port = Number(process.env.PORT ?? 4173);

createServer((request, response) => {
  const requestPath = request.url === '/' ? '/index.html' : request.url;
  const filePath = resolve(root, `.${requestPath}`);

  if (!filePath.startsWith(`${root}\\`)) {
    response.writeHead(403);
    response.end('Forbidden');
    return;
  }

  response.setHeader('Content-Type', 'text/html; charset=utf-8');
  createReadStream(filePath)
    .on('error', () => {
      response.writeHead(404);
      response.end('Not found');
    })
    .pipe(response);
}).listen(port, '127.0.0.1', () => {
  console.log(`Fixture server listening on http://127.0.0.1:${port}`);
});
