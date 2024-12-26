const fs = require('fs');

async function readConfig(filePath) {
    if (!fs.existsSync(filePath)) {
        console.warn("⚠️ nginx.conf not found, using a mock default config.");
        return \`events {
    worker_connections 1024;
}
http {
    server {
        listen 80;
        server_name example.com;
        location / {
            proxy_pass http://backend;
        }
    }
}\`;
    }
    
    return fs.readFileSync(filePath, 'utf8');
}

module.exports = { readConfig };
