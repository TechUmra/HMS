from django.contrib import admin
from .models import Bill


@admin.register(Bill)
class BillAdmin(admin.ModelAdmin):
    list_display = ('id', 'patient', 'amount', 'created_at', 'status')
    search_fields = ('patient__name',)
    list_filter = ('status',)