import sqlite3
import unittest
from formation_service import core

class FormationTests(unittest.TestCase):
    def setUp(self):
        self.c=sqlite3.connect(":memory:")
        core.setup(self.c)

    def tearDown(self):
        self.c.close()

    def entry(self, **kw):
        d={"source":"synthetic-source","observation":"Example observation","date":"2026-11-30"}
        d.update(kw)
        return core.post(self.c,"entry",d)

    def test_inquiry_no_forced_action(self):
        self.entry(intent="inquiry")
        self.assertEqual(core.state(self.c)["returns"],[])

    def test_meditation_no_forced_action(self):
        self.entry(intent="meditation")
        self.assertEqual(len(core.state(self.c)["entries"]),1)

    def test_practice_requires_action(self):
        with self.assertRaises(ValueError):
            self.entry()

    def test_return(self):
        self.entry(practice="Example practice")
        r=core.state(self.c)["returns"][0]
        self.assertEqual(r["due"],"2026-12-07")
        core.post(self.c,"return",{"id":str(r["id"]),"status":"practised","reflection":"Example outcome"})
        self.assertEqual(core.state(self.c)["returns"][0]["status"],"practised")

    def test_bad_date(self):
        with self.assertRaises(ValueError):
            self.entry(practice="Example",review="2026-11-01")

    def test_week_upsert(self):
        for s in ("a","b"):
            core.post(self.c,"week",{"day":"2026-11-30","scripture":s})
        self.assertEqual(core.state(self.c)["weeks"],[{"scripture":"b","day":"2026-11-30"}])

    def test_prayer(self):
        i=core.post(self.c,"prayer",{"request":"Synthetic intention"})["id"]
        core.post(self.c,"prayer_update",{"id":str(i),"status":"closed","note":"Example"})
        self.assertEqual(core.state(self.c)["prayers"][0]["status"],"closed")

    def test_comparison(self):
        r=core.compare({"left":["a"],"right":["a","b"]})
        self.assertEqual(r["same"],1)
        self.assertEqual(r["changes"][0]["kind"],"insert")

    def test_invalid_fields(self):
        with self.assertRaises(ValueError):
            self.entry(intent="inquiry",unsupported="x")
