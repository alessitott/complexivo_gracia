from django.urls import path
from rest_framework.routers import DefaultRouter
from .views import TestViewSet, OrderViewSet
from .test_catalog_views import test_catalog_detail, test_catalog_list_create
from .order_event_views import order_event_detail, order_event_list_create
router = DefaultRouter()
router.register(r"tests", TestViewSet, basename="tests")
router.register(r"orders", OrderViewSet, basename="orders")

urlpatterns = [
    path("test-catalog/", test_catalog_list_create),
    path("test-catalog/<str:id>/", test_catalog_detail),
    path("order-event/", order_event_list_create),
    path("order-event/<str:id>/", order_event_detail),
]
urlpatterns += router.urls