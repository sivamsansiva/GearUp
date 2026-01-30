from django.contrib import admin
from .models import CartItem


@admin.register(CartItem)
class CartItemAdmin(admin.ModelAdmin):
    list_display = ['id', 'customer', 'product', 'quantity', 'subtotal', 'created_at']
    search_fields = ['customer__full_name', 'product__name']
    list_filter = ['created_at']
