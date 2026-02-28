from rest_framework import serializers
from .models import LabOrders

class TestCatalogoSerializer(serializers.Serializer):
    test_name = serializers.CharField(max_length=120)
    category = serializers.CharField(required=False)
    normal_range = serializers.CharField(required=False)
    is_active = serializers.BooleanField(default=True)

class OrderEventSerializer(serializers.Serializer):
    def validate_reservation_id(self, value):
        if not LabOrders.objects.filter(id=value).exists():
            raise serializers.ValidationError("Order not found")
        return value
    order_id = serializers.IntegerField() 
    class Type:
        CREATED = "creado"
        PROCESSING = "procesando"
        COMPLETED = "completado"
        CANCELLED = "cancelado"
        RESULT_UPDATE = "actualizacion_resultado"

        CHOICES = [
            (CREATED, "Creado"),
            (PROCESSING, "Procesando"),
            (CANCELLED, "Cancelado"),
            (RESULT_UPDATE, "Resultado Actualizado"),
        ]# ID de Vehiculo (Postgres)
    event_type = serializers.ChoiceField(
        choices=Type.CHOICES,
        default=Type.CREATED
    )
    class Source:
        WEB = "web"
        MOBILE = "movil"
        SYSTEM = "sistema"

        CHOICES = [
            (WEB, "Web"),
            (MOBILE, "Movil"),
            (SYSTEM, "Sistema"),
        ]
    source = serializers.ChoiceField(
        choices=Source.CHOICES,
        default=Source.SYSTEM
    )
    note = serializers.CharField(required=False)
    created_at = serializers.DateField(required=False)    # Ej: 2026-02-04
