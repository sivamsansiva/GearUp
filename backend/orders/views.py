from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.db import transaction
from django.db.models import F
from .models import Order, OrderItem
from .serializers import OrderSerializer, CreateOrderSerializer
from .utils import send_order_confirmation_email
from accounts.models import Customer
from cart.models import CartItem
from products.models import Product


@api_view(['GET', 'POST'])
def order_list_create(request):
    """
    GET: Get orders for a customer (requires customer_id query param)
    POST: Create a new order from cart
    """
    if request.method == 'GET':
        customer_id = request.query_params.get('customer_id')
        if customer_id:
            orders = Order.objects.filter(customer_id=customer_id)
        else:
            orders = Order.objects.all()
        serializer = OrderSerializer(orders, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)
    
    elif request.method == 'POST':
        serializer = CreateOrderSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        
        customer_id = serializer.validated_data['customer_id']
        
        # Get customer
        try:
            customer = Customer.objects.get(pk=customer_id)
        except Customer.DoesNotExist:
            return Response(
                {"error": "Customer not found"}, 
                status=status.HTTP_404_NOT_FOUND
            )
        
        # Get cart items
        cart_items = CartItem.objects.filter(customer_id=customer_id)
        if not cart_items.exists():
            return Response(
                {"error": "Cart is empty"}, 
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Create order with transaction
        try:
            with transaction.atomic():
                # Calculate total
                total_amount = sum(item.subtotal for item in cart_items)
                
                # Create order
                order = Order.objects.create(
                    customer=customer,
                    delivery_address=serializer.validated_data['delivery_address'],
                    contact_phone=serializer.validated_data['contact_phone'],
                    notes=serializer.validated_data.get('notes', ''),
                    total_amount=total_amount,
                )
                
                # Create order items and update product stock
                for cart_item in cart_items:
                    # Get fresh product instance with lock
                    product = Product.objects.select_for_update().get(pk=cart_item.product_id)
                    
                    # Check if enough stock
                    if product.stock < cart_item.quantity:
                        raise Exception(f"Insufficient stock for {product.name}. Available: {product.stock}")
                    
                    # Create order item
                    OrderItem.objects.create(
                        order=order,
                        product=product,
                        quantity=cart_item.quantity,
                        price=product.price,
                    )
                    
                    # Update product stock directly in database
                    Product.objects.filter(pk=product.pk).update(stock=F('stock') - cart_item.quantity)
                
                # Clear cart
                cart_items.delete()
            
            # Send confirmation email (outside transaction)
            print(f"[ORDER] Order #{order.id} created, attempting to send email...")
            email_sent = send_order_confirmation_email(order)
            print(f"[ORDER] Email sent result: {email_sent}")
            
            order_serializer = OrderSerializer(order)
            return Response(order_serializer.data, status=status.HTTP_201_CREATED)
            
        except Exception as e:
            return Response(
                {"error": str(e)}, 
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )


@api_view(['GET'])
def order_detail(request, pk):
    """Get a specific order by ID."""
    try:
        order = Order.objects.get(pk=pk)
        serializer = OrderSerializer(order)
        return Response(serializer.data, status=status.HTTP_200_OK)
    except Order.DoesNotExist:
        return Response(
            {"error": "Order not found"}, 
            status=status.HTTP_404_NOT_FOUND
        )
