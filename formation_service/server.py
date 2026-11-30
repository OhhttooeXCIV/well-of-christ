"""Loopback-only JSON API. No CORS, static files, or cloud deployment."""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from contextlib import closing
import hmac
import json
import os
from pathlib import Path
import secrets
import sqlite3
from . import core

HOSTS = {"127.0.0.1:8765", "localhost:8765"}
ORIGINS = {"http://127.0.0.1:8765","http://localhost:8765"}
DB = Path(os.environ.get("KINGSMEN_DB","local_data/research.sqlite3"))
TOKEN = secrets.token_urlsafe(32)

class Handler(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def response(self, status, obj):
        body=json.dumps(obj,ensure_ascii=False).encode()
        self.send_response(status)
        self.send_header("Content-Type","application/json; charset=utf-8")
        self.send_header("Content-Length",str(len(body)))
        self.send_header("Cache-Control","no-store")
        self.send_header("X-Content-Type-Options","nosniff")
        self.send_header("Referrer-Policy","no-referrer")
        self.end_headers()
        self.wfile.write(body)

    def allowed(self):
        if self.headers.get("Host") not in HOSTS or self.headers.get("Origin") not in (None,*ORIGINS):
            self.response(403,{"error":"Invalid host or origin"})
            return False
        if not hmac.compare_digest(self.headers.get("X-Atlas-Token","").encode(),TOKEN.encode()):
            self.response(401,{"error":"Token required"})
            return False
        return True

    def do_GET(self):
        if not self.allowed():
            return
        if self.path=="/api/health":
            return self.response(200,{"app":"living-word","scope":"local-api"})
        if self.path!="/api/formation/state":
            return self.response(404,{"error":"Not found"})
        with closing(sqlite3.connect(DB)) as c:
            core.setup(c)
            self.response(200,core.state(c))

    def do_POST(self):
        if not self.allowed():
            return
        if not self.path.startswith("/api/formation/"):
            return self.response(404,{"error":"Not found"})
        try:
            size=int(self.headers.get("Content-Length","0"))
            if not 0<size<=2_000_000 or self.headers.get_content_type()!="application/json":
                raise ValueError("Invalid request")
            payload=json.loads(self.rfile.read(size))
            with closing(sqlite3.connect(DB)) as c:
                core.setup(c)
                with c:
                    result=core.post(c,self.path.removeprefix("/api/formation/"),payload)
            self.response(200,result)
        except LookupError:
            self.response(404,{"error":"Not found"})
        except (ValueError,TypeError,KeyError,OverflowError):
            self.response(400,{"error":"Invalid request"})

def main():
    DB.parent.mkdir(parents=True,exist_ok=True)
    with closing(sqlite3.connect(DB)) as c:
        core.setup(c)
        c.commit()
    print("Local API: http://127.0.0.1:8765",flush=True)
    print("Session token: "+TOKEN,flush=True)
    ThreadingHTTPServer(("127.0.0.1",8765),Handler).serve_forever()

if __name__=="__main__":
    main()
