const fs = require('fs');
const { execSync } = require('child_process');
const path = require('path');

console.log(`
🔐 Generador de Certificados SSL
===============================
`);

// Create certificates directory
const certDir = path.join(__dirname, 'certificates');
if (!fs.existsSync(certDir)) {
    fs.mkdirSync(certDir);
    console.log('📁 Directorio de certificados creado');
}

// Check if OpenSSL is available
try {
    execSync('openssl version', { stdio: 'ignore' });
    console.log('✅ OpenSSL detectado');
} catch (error) {
    console.log('❌ OpenSSL no encontrado');
    console.log('');
    console.log('Para generar certificados SSL necesitas OpenSSL:');
    console.log('1. Descargar desde: https://slproweb.com/products/Win32OpenSSL.html');
    console.log('2. Instalar la versión "Win64 OpenSSL v3.x.x Light"');
    console.log('3. Agregar a PATH: C:\\Program Files\\OpenSSL-Win64\\bin');
    console.log('4. Reiniciar terminal y ejecutar nuevamente');
    console.log('');
    console.log('Alternativamente, usa los certificados pre-generados incluidos.');
    process.exit(1);
}

try {
    // Generate private key
    console.log('🔑 Generando clave privada...');
    execSync(`openssl genrsa -out "${path.join(certDir, 'server.key')}" 2048`, { stdio: 'inherit' });
    
    // Generate certificate signing request
    console.log('📝 Generando solicitud de certificado...');
    const csrConfig = `
[req]
distinguished_name = req_distinguished_name
req_extensions = v3_req
prompt = no

[req_distinguished_name]
C = MX
ST = Ciudad de Mexico
L = Ciudad de Mexico
O = Consultas Dr. Leyva
OU = IT Department
CN = localhost

[v3_req]
keyUsage = keyEncipherment, dataEncipherment
extendedKeyUsage = serverAuth
subjectAltName = @alt_names

[alt_names]
DNS.1 = localhost
DNS.2 = *.localhost
IP.1 = 127.0.0.1
IP.2 = ::1
`;
    
    fs.writeFileSync(path.join(certDir, 'csr.conf'), csrConfig);
    
    execSync(`openssl req -new -key "${path.join(certDir, 'server.key')}" -out "${path.join(certDir, 'server.csr')}" -config "${path.join(certDir, 'csr.conf')}"`, { stdio: 'inherit' });
    
    // Generate self-signed certificate
    console.log('🏆 Generando certificado SSL...');
    execSync(`openssl x509 -req -in "${path.join(certDir, 'server.csr')}" -signkey "${path.join(certDir, 'server.key')}" -out "${path.join(certDir, 'server.crt')}" -days 365 -extensions v3_req -extfile "${path.join(certDir, 'csr.conf')}"`, { stdio: 'inherit' });
    
    // Clean up
    fs.unlinkSync(path.join(certDir, 'server.csr'));
    fs.unlinkSync(path.join(certDir, 'csr.conf'));
    
    console.log('');
    console.log('✅ Certificados SSL generados exitosamente!');
    console.log('📁 Ubicación:', certDir);
    console.log('🔑 Clave privada: server.key');
    console.log('🏆 Certificado: server.crt');
    console.log('');
    console.log('⚠️  IMPORTANTE: Este es un certificado auto-firmado');
    console.log('   El navegador mostrará una advertencia de seguridad');
    console.log('   Haz clic en "Avanzado" > "Continuar a localhost"');
    
} catch (error) {
    console.error('❌ Error generando certificados:', error.message);
    process.exit(1);
}
