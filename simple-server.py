#!/usr/bin/env python3
import http.server
import socketserver
import webbrowser
import os
import sys
from pathlib import Path

PORT = 8080

class CustomHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        super().end_headers()

    def log_message(self, format, *args):
        # Custom log format
        print(f"📄 {args[0]} - {args[1]} - {args[2]}")

def main():
    # Change to the directory containing the HTML files
    web_dir = Path(__file__).parent
    os.chdir(web_dir)
    
    print("""
🏥 Servidor de Consultas Dr. Leyva
==================================
""")
    
    try:
        with socketserver.TCPServer(("", PORT), CustomHTTPRequestHandler) as httpd:
            print(f"📍 URL Local: http://localhost:{PORT}")
            print(f"📱 URL Red: http://192.168.1.XXX:{PORT}")
            print(f"🌐 Para acceder desde otros dispositivos, usa tu IP local")
            print(f"")
            print(f"✅ Servidor corriendo en puerto {PORT}")
            print(f"🔄 Presiona Ctrl+C para detener el servidor")
            print(f"")
            
            # Try to open browser automatically
            try:
                webbrowser.open(f'http://localhost:{PORT}')
                print(f"🌐 Abriendo navegador automáticamente...")
            except:
                print(f"💡 Abre manualmente: http://localhost:{PORT}")
            
            print(f"")
            httpd.serve_forever()
            
    except KeyboardInterrupt:
        print(f"\n🛑 Cerrando servidor...")
        print(f"✅ Servidor cerrado correctamente")
    except OSError as e:
        if e.errno == 10048:  # Port already in use
            print(f"❌ Error: El puerto {PORT} ya está en uso")
            print(f"💡 Intenta cerrar otros servidores o usar otro puerto")
        else:
            print(f"❌ Error: {e}")
    except Exception as e:
        print(f"❌ Error inesperado: {e}")

if __name__ == "__main__":
    main()
