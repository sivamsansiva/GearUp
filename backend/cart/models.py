from django.db import models
from accounts.models import Customer
from products.models import Product


class CartItem(models.Model):
    """Cart item model linking customer and product."""
    customer = models.ForeignKey(
        Customer, 
        on_delete=models.CASCADE, 
        related_name='cart_items'
    )
    product = models.ForeignKey(
        Product, 
        on_delete=models.CASCADE, 
        related_name='cart_items'
    )
    quantity = models.PositiveIntegerField(default=1)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'cart_items'
        unique_together = ['customer', 'product']
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.customer.full_name} - {self.product.name} x {self.quantity}"

    @property
    def subtotal(self):
        return self.product.price * self.quantity
