from django.db import models

class LabTest(models.Model):
    test_name = models.CharField(max_length=150, unique=True)
    sample_type = models.CharField(max_length=60)
    price = models.DecimalField(max_digits=10, decimal_places=2 )
    is_available = models.BooleanField(default=True)
    
    def __str__(self):
        return self.test_name

class LabOrders(models.Model):
    test_id = models.ForeignKey(LabTest, on_delete=models.PROTECT, related_name="prebas")
    patient_name = models.CharField(max_length=120)
    class Estado(models.TextChoices):
        CREATED = "creado","Creado"
        PROCESSING= "procesando","Procesando"
        COMPLETED = "completado","Completado"
        CANCELLED= "cancelado","Cancelado"
    status = models.CharField(
        max_length=20,
        choices=Estado.choices,
        default=Estado.CREATED)
    result_summary = models.CharField(max_length=300, null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.test_id.test_name} {self.patient_name} ({self.status})"