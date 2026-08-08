from django.db import models
from django.conf import settings


class Doctor(models.Model):
    user = models.OneToOneField(settings.AUTH_USER_MODEL, null=True, blank=True, on_delete=models.SET_NULL)
    name = models.CharField(max_length=200)
    specialization = models.CharField(max_length=100)
    experience = models.PositiveIntegerField(default=0)
    phone = models.CharField(max_length=20, blank=True)

    def __str__(self):
        return self.name