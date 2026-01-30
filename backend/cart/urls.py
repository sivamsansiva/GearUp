from django.urls import path
from . import views

urlpatterns = [
    path('', views.cart_list_create, name='cart-list-create'),
    path('<int:pk>/', views.cart_detail, name='cart-detail'),
]
