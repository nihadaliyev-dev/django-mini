import pytest
from rest_framework.test import APIClient
from shop.models import Category, Product


@pytest.mark.django_db
def test_list_has_no_n_plus_one(django_assert_max_num_queries):
    cat = Category.objects.create(name="Telefon")
    for i in range(20):
        Product.objects.create(category=cat, name=f"P{i}", price=10)

    with django_assert_max_num_queries(3):
        resp = APIClient().get("/api/products/")

    assert resp.status_code == 200


@pytest.mark.django_db
def test_anonymous_cannot_create():
    resp = APIClient().post("/api/products/", {"name": "x"}, format="json")
    assert resp.status_code in (401, 403)
