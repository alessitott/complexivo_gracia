from django.shortcuts import render

# Create your views here.
from rest_framework import viewsets
from rest_framework.permissions import AllowAny
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.filters import SearchFilter, OrderingFilter
from .models import LabTest, LabOrders
from .serializers import TestSerializer, OrderSerializer
from .permissions import IsAdminOrReadOnly

class TestViewSet(viewsets.ModelViewSet):
    queryset = LabTest.objects.all().order_by("id")
    serializer_class = TestSerializer
    permission_classes = [IsAdminOrReadOnly]
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    search_fields = ["test_name"]
    ordering_fields = ["id", "test_name", "price", "is_available"]
    def get_permissions(self):
        # Público: SOLO listar preubas
        if self.action == "list":
            return [AllowAny()]
        return super().get_permissions()

class OrderViewSet(viewsets.ModelViewSet):
    queryset = LabOrders.objects.select_related("test_id").all().order_by("-id")
    serializer_class = OrderSerializer
    permission_classes = [IsAdminOrReadOnly]
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    filterset_fields = ["test_id"]
    search_fields = ["patient_name", "status", "test_id__test_name"]
    ordering_fields = ["id", "patient_name", "status", "created_at"]

 