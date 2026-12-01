# Django Mini-Catalog API

A focused Django + Django REST Framework (DRF) product catalog API built to practice Django ORM, migrations, admin panel, query optimization, and automated API testing.

## Tech Stack
- Python 3.14, Django, Django REST Framework
- pytest & pytest-django
- SQLite (local development)

## Quick Start
```bash
python -m venv .venv
.venv\Scripts\Activate.ps1   # Linux/macOS: source .venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver