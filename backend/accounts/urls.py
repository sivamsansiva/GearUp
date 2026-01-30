from django.urls import path
from . import views

urlpatterns = [
    path('', views.customer_list_create, name='customer-list-create'),
    path('<int:pk>/', views.customer_detail, name='customer-detail'),
    path('login/', views.customer_login, name='customer-login'),
]
