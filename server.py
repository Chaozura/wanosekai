#!/usr/bin/env python3
import http.server
import socketserver
import os
import webbrowser

PORT = 8000

class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        super().end_headers()

if __name__ == "__main__":
    # Changer vers le répertoire du script
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    
    with socketserver.TCPServer(("", PORT), MyHTTPRequestHandler) as httpd:
        print(f"🌐 Serveur démarré sur http://localhost:{PORT}")
        print(f"📁 Dossier: {os.getcwd()}")
        print(f"🎵 Ouvrez http://localhost:{PORT}/index.html dans votre navigateur")
        print("📱 Appuyez sur Ctrl+C pour arrêter le serveur")
        
        # Ouvrir automatiquement le navigateur
        webbrowser.open(f"http://localhost:{PORT}/index.html")
        
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n🛑 Serveur arrêté")
