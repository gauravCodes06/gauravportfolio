from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_health_check():
    res = client.get("/api/health")
    assert res.status_code == 200
    body = res.json()
    assert body["status"] == "ok"
    assert "llm_configured" in body
    assert "contact_delivery_configured" in body


def test_assistant_notevault():
    res = client.post(
        "/api/assistant/chat",
        json={"question": "What is NoteVault?", "history": []},
    )
    assert res.status_code == 200
    body = res.json()
    assert "NoteVault" in body["answer"]
    assert body["mode"] in ("llm", "retrieval-fallback")
    assert any(s.get("route") == "/projects/notevault" for s in body["sources"])


def test_assistant_unknown_fact():
    res = client.post(
        "/api/assistant/chat",
        json={"question": "What is Gaurav's favorite pizza topping?", "history": []},
    )
    assert res.status_code == 200
    body = res.json()
    assert "don't have verified information" in body["answer"].lower()


def test_assistant_farm2value():
    res = client.post(
        "/api/assistant/chat",
        json={"question": "Explain Farm2Value.", "history": []},
    )
    assert res.status_code == 200
    body = res.json()
    assert "AgroShare" in body["answer"]


def test_contact_validation_rejects_bad_email():
    res = client.post(
        "/api/contact",
        json={
            "name": "Recruiter",
            "email": "not-an-email",
            "subject": "Hello",
            "message": "Interested in discussing a role.",
        },
    )
    assert res.status_code == 422


def test_contact_honest_unconfigured_status():
    res = client.post(
        "/api/contact",
        json={
            "name": "Hiring Manager",
            "email": "manager@example.com",
            "subject": "Portfolio Inquiry",
            "message": "We would love to connect about an opportunity.",
            "website": "",
        },
    )
    assert res.status_code == 200
    body = res.json()
    assert body["status"] in ("sent", "not_configured")
    assert body["message"]
