"""Formation workflows; no private corpus or automated spiritual assessment."""
import json
from datetime import date, datetime, timedelta, timezone
from difflib import SequenceMatcher

FIELDS = {"source", "scripture", "observation", "interpretation", "assumption",
          "situation", "practice", "boundary", "mode", "date", "review", "intent",
          "raw", "association", "evidence", "counter", "correction", "synthesis",
          "communication"}

def setup(c):
    c.execute("PRAGMA foreign_keys=ON")
    c.execute("CREATE TABLE IF NOT EXISTS formation (id INTEGER PRIMARY KEY, data TEXT NOT NULL, created TEXT NOT NULL)")
    c.execute("CREATE TABLE IF NOT EXISTS returns (id INTEGER PRIMARY KEY, entry_id INTEGER NOT NULL, due TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'open', reflection TEXT NOT NULL DEFAULT '', FOREIGN KEY(entry_id) REFERENCES formation(id))")
    c.execute("CREATE TABLE IF NOT EXISTS weeks (day TEXT PRIMARY KEY, data TEXT NOT NULL)")
    c.execute("CREATE TABLE IF NOT EXISTS prayers (id INTEGER PRIMARY KEY, data TEXT NOT NULL, created TEXT NOT NULL)")

def clean(d, allowed):
    if not isinstance(d, dict) or not set(d) <= allowed or any(not isinstance(v, str) or len(v) > 12000 for v in d.values()):
        raise ValueError("Invalid fields")
    return {k: v.strip() for k, v in d.items()}

def valid_date(s):
    d = date.fromisoformat(s)
    if d.isoformat() != s:
        raise ValueError("Use YYYY-MM-DD")
    return d

def now():
    return datetime.now(timezone.utc).isoformat()

def insert(c, table, d):
    return c.execute(f"INSERT INTO {table}(data,created) VALUES (?,?)", (json.dumps(d, ensure_ascii=False), now())).lastrowid

def entries(c, table):
    return [dict(json.loads(v), id=i, created=t) for i, v, t in c.execute(f"SELECT id,data,created FROM {table} ORDER BY id DESC")]

def state(c):
    return dict(entries=entries(c, "formation"), prayers=entries(c, "prayers"),
                weeks=[dict(json.loads(v), day=d) for d, v in c.execute("SELECT day,data FROM weeks ORDER BY day")],
                returns=[dict(id=i, entry_id=e, due=d, status=s, reflection=r) for i,e,d,s,r in c.execute("SELECT id,entry_id,due,status,reflection FROM returns ORDER BY due,id")])

def compare(d):
    if not isinstance(d, dict) or set(d) != {"left", "right"}:
        raise ValueError("Provide two paragraph arrays")
    a, b = d["left"], d["right"]
    for arr in (a,b):
        if not isinstance(arr, list) or len(arr) > 500 or any(not isinstance(p,str) or len(p)>12000 for p in arr):
            raise ValueError("Invalid paragraph array")
    ops = SequenceMatcher(None,a,b,autojunk=False).get_opcodes()
    return {"same": sum(j-i for tag,i,j,k,l in ops if tag=="equal"),
            "changes": [dict(kind=tag,left_start=i+1,right_start=k+1,left=a[i:j],right=b[k:l]) for tag,i,j,k,l in ops if tag!="equal"],
            "warning": "Text comparison does not establish chronology or theological authority."}

def post(c, action, d):
    if action == "entry":
        d = clean(d, FIELDS)
        intent = d.get("intent", "practice")
        if intent not in ("practice","inquiry","meditation") or not d.get("source") or not d.get("observation") or (intent=="practice" and not d.get("practice")):
            raise ValueError("Source and observation required; practice requires a next step")
        start = valid_date(d.get("date") or date.today().isoformat())
        due = valid_date(d.get("review") or (start+timedelta(days=7)).isoformat()) if intent=="practice" or d.get("review") else None
        if due and due < start:
            raise ValueError("Review cannot precede entry")
        d.update(intent=intent,date=start.isoformat(),review=due.isoformat() if due else "")
        i = insert(c,"formation",d)
        if due:
            c.execute("INSERT INTO returns(entry_id,due) VALUES (?,?)",(i,due.isoformat()))
        return {"id":i}
    if action == "return":
        d=clean(d,{"id","status","reflection","due"})
        i=int(d["id"])
        row=c.execute("SELECT status FROM returns WHERE id=?",(i,)).fetchone()
        if not row or row[0]!="open":
            raise ValueError("Review not open")
        s,r=d["status"],d.get("reflection","")
        if s=="reschedule":
            c.execute("UPDATE returns SET due=? WHERE id=?",(valid_date(d["due"]).isoformat(),i))
        elif s in ("practised","reconsidered","not_now") and r:
            c.execute("UPDATE returns SET status=?,reflection=? WHERE id=?",(s,r,i))
        else:
            raise ValueError("Select an outcome and write a reflection")
        return {"saved":True}
    if action == "week":
        d=clean(d,{"day","scripture","reflection","action","impact"})
        day=valid_date(d.pop("day")).isoformat()
        c.execute("INSERT INTO weeks VALUES (?,?) ON CONFLICT(day) DO UPDATE SET data=excluded.data",(day,json.dumps(d,ensure_ascii=False)))
        return {"saved":True}
    if action == "prayer":
        d=clean(d,{"alias","request","boundary","followup","status"})
        if not d.get("request") or d.get("status","ongoing") not in ("ongoing","closed"):
            raise ValueError("Invalid prayer intention")
        if d.get("followup"):
            valid_date(d["followup"])
        d.setdefault("status","ongoing")
        return {"id":insert(c,"prayers",d)}
    if action == "prayer_update":
        d=clean(d,{"id","status","note"})
        i=int(d["id"])
        row=c.execute("SELECT data FROM prayers WHERE id=?",(i,)).fetchone()
        if not row or d.get("status") not in ("ongoing","closed"):
            raise ValueError("Invalid prayer")
        obj=json.loads(row[0])
        obj.update(status=d["status"],note=d.get("note",""))
        c.execute("UPDATE prayers SET data=? WHERE id=?",(json.dumps(obj,ensure_ascii=False),i))
        return {"saved":True}
    if action == "compare":
        return compare(d)
    raise LookupError("Unknown action")
