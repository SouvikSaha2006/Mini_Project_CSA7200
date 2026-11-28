"""
SatyaCheck — API Tests
Run with: pytest tests/ -v
"""
import os
import pytest
from httpx import AsyncClient, ASGITransport

# Use an isolated SQLite DB for tests so local dev DB state never interferes
os.environ["DATABASE_URL"] = "sqlite+aiosqlite:///./test_satyacheck.db"

from app.main import app, _seed_default_users
from app.core.database import init_db, engine


@pytest.fixture(scope="session", autouse=True)
async def setup_test_db():
    if os.path.exists("test_satyacheck.db"):
        os.remove("test_satyacheck.db")
    await init_db()
    await _seed_default_users()
    yield
    await engine.dispose()
    if os.path.exists("test_satyacheck.db"):
        os.remove("test_satyacheck.db")


@pytest.fixture(scope="session")
async def client():
    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as c:
        yield c


@pytest.fixture(scope="session")
async def auth_headers(client):
    """Login and retrieve valid JWT bearer token."""
    res = await client.post("/api/auth/login", json={
        "email": "admin@satyacheck.in",
        "password": "Admin@SatyaCheck2026!"
    })
    assert res.status_code == 200
    token = res.json()["access_token"]
    return {"Authorization": f"Bearer {token}"}


@pytest.mark.asyncio
async def test_health(client):
    res = await client.get("/health")
    assert res.status_code == 200
    assert res.json()["status"] in ["ok", "degraded"]


@pytest.mark.asyncio
async def test_root(client):
    res = await client.get("/")
    assert res.status_code == 200
    data = res.json()
    assert data["name"] == "SatyaCheck API"


@pytest.mark.asyncio
async def test_login_success(client):
    res = await client.post("/api/auth/login", json={
        "email": "admin@satyacheck.in",
        "password": "Admin@SatyaCheck2026!"
    })
    assert res.status_code == 200
    data = res.json()
    assert "access_token" in data
    assert data["role"] == "admin"


@pytest.mark.asyncio
async def test_login_invalid(client):
    res = await client.post("/api/auth/login", json={
        "email": "admin@satyacheck.in",
        "password": "WrongPassword123!"
    })
    assert res.status_code == 401


@pytest.mark.asyncio
async def test_dashboard_stats(client, auth_headers):
    res = await client.get("/api/dashboard/stats", headers=auth_headers)
    assert res.status_code == 200
    data = res.json()
    assert "total_verifications" in data
    assert "deepfakes_today" in data
    assert data["accuracy_percent"] > 0


@pytest.mark.asyncio
async def test_incidents(client, auth_headers):
    res = await client.get("/api/dashboard/incidents", headers=auth_headers)
    assert res.status_code == 200
    data = res.json()
    items = data.get("items") if isinstance(data, dict) else data
    assert isinstance(items, list)


@pytest.mark.asyncio
async def test_candidates(client, auth_headers):
    res = await client.get("/api/registry/candidates", headers=auth_headers)
    assert res.status_code == 200
    data = res.json()
    items = data.get("items") if isinstance(data, dict) else data
    assert isinstance(items, list)


@pytest.mark.asyncio
async def test_search_candidates(client, auth_headers):
    res = await client.get("/api/registry/search?q=Gandhi", headers=auth_headers)
    assert res.status_code == 200
    data = res.json()
    assert isinstance(data, list)


@pytest.mark.asyncio
async def test_fingerprints(client, auth_headers):
    res = await client.get("/api/viral/fingerprints", headers=auth_headers)
    assert res.status_code == 200
    data = res.json()
    assert isinstance(data, list)
    assert len(data) > 0
    assert "id" in data[0]
    assert "estimated_reach" in data[0]


@pytest.mark.asyncio
async def test_recent_verifications(client, auth_headers):
    res = await client.get("/api/detect/recent", headers=auth_headers)
    assert res.status_code == 200
    data = res.json()
    items = data.get("items") if isinstance(data, dict) else data
    assert isinstance(items, list)


@pytest.mark.asyncio
async def test_mcc_violations(client, auth_headers):
    res = await client.get("/api/dashboard/mcc-violations", headers=auth_headers)
    assert res.status_code == 200
    data = res.json()
    assert isinstance(data, list)
    assert len(data) > 0
    assert "it_act_section" in data[0]
