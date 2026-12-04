#!/usr/bin/env node
/*
 * serve.js —— 三人环传小牌盒 · 零依赖静态服务器
 * 用法：node serve.js [端口]   （默认 8080，监听 0.0.0.0）
 * 图形应用本身是纯静态页面，也可以直接双击 index.html 用 file:// 打开。
 */
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const PORT = Number(process.argv[2] || process.env.PORT || 8080);
const HOST = process.env.HOST || '0.0.0.0';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.md': 'text/markdown; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8'
};

const server = http.createServer((req, res) => {
  try {
    let urlPath = decodeURIComponent(req.url.split('?')[0]);
    if (urlPath === '/') urlPath = '/index.html';
    const filePath = path.normalize(path.join(ROOT, urlPath));
    if (!filePath.startsWith(ROOT)) {
      res.writeHead(403); res.end('Forbidden'); return;
    }
    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('404 Not Found: ' + urlPath);
        return;
      }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(filePath)] || 'application/octet-stream' });
      res.end(data);
    });
  } catch (e) {
    res.writeHead(500); res.end(String(e));
  }
});

server.listen(PORT, HOST, () => {
  console.log('三人环传小牌盒已启动：');
  console.log('  本机浏览器： http://localhost:' + PORT + '/');
  console.log('  虚拟桌面内： http://127.0.0.1:' + PORT + '/');
  console.log('  或直接打开： ' + path.join(ROOT, 'index.html'));
  console.log('按 Ctrl+C 停止。');
});
