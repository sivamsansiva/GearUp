from rest_framework import serializers
from .models import Customer


class CustomerSerializer(serializers.ModelSerializer):
    """Serializer for Customer model."""
    password = serializers.CharField(write_only=True, required=True, min_length=6)
    
    class Meta:
        model = Customer
        fields = ['id', 'full_name', 'email', 'password', 'phone_number', 'address', 'created_at']
        read_only_fields = ['id', 'created_at']
        extra_kwargs = {
            'password': {'write_only': True}
        }

    def validate_email(self, value):
        """Validate email uniqueness on create."""
        if self.instance is None:  # Only check on create, not update
            if Customer.objects.filter(email=value).exists():
                raise serializers.ValidationError("A customer with this email already exists.")
        return value
    
    def create(self, validated_data):
        """Create customer with hashed password."""
        password = validated_data.pop('password')
        customer = Customer(**validated_data)
        customer.set_password(password)
        customer.save()
        return customer
