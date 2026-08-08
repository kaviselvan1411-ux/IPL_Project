"""
app.py
Production Flask Application for IPL Match Data Analytics Dashboard & ML API.
Compatible with Render, Vercel, Railway, PythonAnywhere, Heroku, and local deployment.
"""

from flask import Flask, send_file, send_from_directory, jsonify, request
import os

app = Flask(__name__, static_folder='.', static_url_path='')

@app.route('/')
def index():
    # Serve main interactive dashboard
    return send_file('index.html')

@app.route('/<path:filename>')
def serve_static(filename):
    # Serve static assets (CSS, JS, CSV, ZIP, IPYNB)
    if os.path.exists(filename):
        return send_from_directory('.', filename)
    return send_file('index.html')

@app.route('/api/health')
def health():
    return jsonify({"status": "healthy", "project": "IPL Match Data Analytics"})

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 8080))
    app.run(host='0.0.0.0', port=port, debug=True)