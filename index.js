import http from 'node:http';
import fs from 'node:fs/promises'

const server = http.createServer(async (req, res) => {
  let path = '/home/ignacio/Documents/repos/simple-node/';
  const url = req.url === '/' ? 'index' : req.url;
  const file = path + url + '.html';

  try {
    const data = await fs.readFile(file, { encoding: 'utf8' });
    res.writeHead(200, { 'Content-Type': 'text/html' })
    res.write(data);
  } catch (err) {
    const errorData = await fs.readFile(path + '404.html', { encoding: 'utf8' });
    res.writeHead(404, { 'Content-Type': 'text/html' })
    res.write(errorData);
  } finally {
    res.end()
  }
})
server.listen(8080);
