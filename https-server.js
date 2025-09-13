const https = require('https');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = 8443;

// MIME types
const mimeTypes = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'application/javascript',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon'
};

// Simple self-signed certificate for development
const options = {
    key: fs.readFileSync(path.join(__dirname, 'certificates', 'server.key')).toString().trim(),
    cert: fs.readFileSync(path.join(__dirname, 'certificates', 'server.crt')).toString().trim()
};

const server = https.createServer(options, (req, res) => {
    const parsedUrl = url.parse(req.url);
    let pathname = parsedUrl.pathname;
    
    if (pathname === '/') {
        pathname = '/index.html';
    }
    
    const filePath = path.join(__dirname, pathname);
    const ext = path.extname(filePath).toLowerCase();
    const contentType = mimeTypes[ext] || 'application/octet-stream';
    
    fs.access(filePath, fs.constants.F_OK, (err) => {
        if (err) {
            res.writeHead(404, { 'Content-Type': 'text/html' });
            res.end('404 - Página no encontrada');
            return;
        }
        
        fs.readFile(filePath, (err, data) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/html' });
                res.end('Error interno del servidor');
                return;
            }
            
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(data);
        });
    });
});

server.listen(PORT, () => {
    console.log(`
🔐 Servidor HTTPS de Consultas Dr. Leyva
=======================================
📍 URL Segura: https://localhost:${PORT}
🔒 Certificado SSL: Auto-firmado
⚠️  Advertencia: El navegador mostrará alerta de seguridad
   Haz clic en "Avanzado" > "Continuar a localhost"

✅ Servidor HTTPS corriendo en puerto ${PORT}
🔄 Presiona Ctrl+C para detener
    `);
});

process.on('SIGINT', () => {
    console.log('\n🛑 Cerrando servidor HTTPS...');
    server.close(() => {
        console.log('✅ Servidor cerrado correctamente');
        process.exit(0);
    });
});
