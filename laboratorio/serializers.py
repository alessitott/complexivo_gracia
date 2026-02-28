from rest_framework import serializers
from .models import LabTest, LabOrders

class TestSerializer(serializers.ModelSerializer):
    class Meta:
        model = LabTest
        fields = "__all__"

class OrderSerializer(serializers.ModelSerializer):
    testid_nombre = serializers.CharField(source="test_id.test_name", read_only=True)

    class Meta:
        model = LabOrders
        fields = "__all__"