"""Backend tests for Verdara Institute API (root, contact CRUD, org info)."""
import os
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://capacity-builder-2.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ----- Root -----
class TestRoot:
    def test_root_ok(self, client):
        r = client.get(f"{API}/")
        assert r.status_code == 200
        body = r.json()
        assert body.get("status") == "ok"
        assert "Verdara" in body.get("message", "")


# ----- Org info -----
class TestOrgInfo:
    def test_org_info_returns_expected_fields(self, client):
        r = client.get(f"{API}/org/info")
        assert r.status_code == 200
        data = r.json()
        for key in ("name", "tagline", "founded", "headquarters", "email", "phone"):
            assert key in data, f"Missing key {key}"
        assert data["name"] == "Verdara Institute"
        assert isinstance(data["founded"], int)


# ----- Contact CRUD-ish flow -----
class TestContact:
    created_ids: list = []

    def test_create_contact_valid(self, client):
        payload = {
            "name": "TEST_Jane Doe",
            "email": "test_jane@example.com",
            "organization": "TEST_Org",
            "subject": "TEST Partnership inquiry",
            "message": "Hello, this is a TEST message from pytest.",
            "inquiry_type": "partnership",
        }
        r = client.post(f"{API}/contact", json=payload)
        assert r.status_code == 200, r.text
        body = r.json()
        assert "id" in body and isinstance(body["id"], str) and len(body["id"]) > 0
        assert body["name"] == payload["name"]
        assert body["email"] == payload["email"]
        assert body["subject"] == payload["subject"]
        assert body["message"] == payload["message"]
        assert body["inquiry_type"] == "partnership"
        assert "created_at" in body
        TestContact.created_ids.append(body["id"])

    def test_create_contact_minimum_required(self, client):
        payload = {
            "name": "TEST_Min",
            "email": "test_min@example.com",
            "subject": "TEST minimum",
            "message": "Min payload",
        }
        r = client.post(f"{API}/contact", json=payload)
        assert r.status_code == 200
        b = r.json()
        # default inquiry_type
        assert b.get("inquiry_type") == "general"
        TestContact.created_ids.append(b["id"])

    @pytest.mark.parametrize("missing", ["name", "email", "subject", "message"])
    def test_create_contact_missing_required_field(self, client, missing):
        payload = {
            "name": "TEST_X",
            "email": "test_x@example.com",
            "subject": "TEST",
            "message": "msg",
        }
        payload.pop(missing)
        r = client.post(f"{API}/contact", json=payload)
        assert r.status_code == 422, f"Expected 422 for missing {missing}, got {r.status_code}"

    def test_create_contact_invalid_email(self, client):
        payload = {
            "name": "TEST_BadEmail",
            "email": "not-an-email",
            "subject": "TEST",
            "message": "msg",
        }
        r = client.post(f"{API}/contact", json=payload)
        assert r.status_code == 422

    def test_create_contact_empty_strings(self, client):
        payload = {
            "name": "",
            "email": "test_empty@example.com",
            "subject": "",
            "message": "",
        }
        r = client.post(f"{API}/contact", json=payload)
        assert r.status_code == 422

    def test_list_contacts_persisted_and_sorted(self, client):
        r = client.get(f"{API}/contact")
        assert r.status_code == 200
        rows = r.json()
        assert isinstance(rows, list)
        # Ensure no Mongo _id leak
        for row in rows:
            assert "_id" not in row
            assert "id" in row and "created_at" in row
        # Verify created entries are present
        ids = {row["id"] for row in rows}
        for cid in TestContact.created_ids:
            assert cid in ids, f"Created id {cid} not found in GET /contact"
        # Ensure sorted by created_at desc
        timestamps = [row["created_at"] for row in rows]
        assert timestamps == sorted(timestamps, reverse=True), "Contacts not sorted desc by created_at"

    def test_list_contacts_limit(self, client):
        r = client.get(f"{API}/contact", params={"limit": 1})
        assert r.status_code == 200
        rows = r.json()
        assert len(rows) <= 1
