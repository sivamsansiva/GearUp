from rest_framework import serializers
from .models import CartItem
from products.serializers import ProductSerializer


class CartItemSerializer(serializers.ModelSerializer):
    """Serializer for CartItem model."""
    product_details = ProductSerializer(source='product', read_only=True)
    subtotal = serializers.DecimalField(max_digits=10, decimal_places=2, read_only=True)
    
    class Meta:
        model = CartItem
        fields = ['id', 'customer', 'product', 'product_details', 'quantity', 'subtotal', 'created_at']
        read_only_fields = ['id', 'created_at', 'subtotal']
        # Remove unique_together validation for create (we handle it in create method)
        validators = []

    def validate_quantity(self, value):
        """Ensure quantity is at least 1."""
        if value < 1:
            raise serializers.ValidationError("Quantity must be at least 1.")
        return value

    def create(self, validated_data):
        """Create or update cart item if already exists."""
        customer = validated_data['customer']
        product = validated_data['product']
        quantity = validated_data['quantity']
        
        cart_item, created = CartItem.objects.get_or_create(
            customer=customer,
            product=product,
            defaults={'quantity': quantity}
        )
        
        if not created:
            cart_item.quantity += quantity
            cart_item.save()
        
        return cart_item
