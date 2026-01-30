from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import CartItem
from .serializers import CartItemSerializer


@api_view(['GET', 'POST'])
def cart_list_create(request):
    """
    GET: Get cart items for a customer (requires customer_id query param)
    POST: Add item to cart
    """
    if request.method == 'GET':
        customer_id = request.query_params.get('customer_id')
        if not customer_id:
            return Response(
                {"error": "customer_id is required"}, 
                status=status.HTTP_400_BAD_REQUEST
            )
        
        cart_items = CartItem.objects.filter(customer_id=customer_id)
        serializer = CartItemSerializer(cart_items, many=True)
        
        # Calculate total
        total = sum(item.subtotal for item in cart_items)
        
        return Response({
            "items": serializer.data,
            "total": total,
            "item_count": cart_items.count()
        }, status=status.HTTP_200_OK)
    
    elif request.method == 'POST':
        print("Cart POST data:", request.data)  # Debug log
        serializer = CartItemSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        print("Cart validation errors:", serializer.errors)  # Debug log
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET', 'PUT', 'DELETE'])
def cart_detail(request, pk):
    """
    GET: Get specific cart item
    PUT: Update cart item quantity
    DELETE: Remove item from cart
    """
    try:
        cart_item = CartItem.objects.get(pk=pk)
    except CartItem.DoesNotExist:
        return Response(
            {"error": "Cart item not found"}, 
            status=status.HTTP_404_NOT_FOUND
        )
    
    if request.method == 'GET':
        serializer = CartItemSerializer(cart_item)
        return Response(serializer.data, status=status.HTTP_200_OK)
    
    elif request.method == 'PUT':
        serializer = CartItemSerializer(cart_item, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    elif request.method == 'DELETE':
        cart_item.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)
