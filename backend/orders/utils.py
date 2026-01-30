import logging
from django.core.mail import send_mail
from django.conf import settings
from django.template.loader import render_to_string

logger = logging.getLogger(__name__)


def send_order_confirmation_email(order):
    """Send order confirmation email to customer."""
    try:
        print(f"[EMAIL] Starting to send email for order #{order.id}")
        print(f"[EMAIL] Customer email: {order.customer.email}")
        print(f"[EMAIL] From email: {settings.EMAIL_HOST_USER}")
        
        subject = f"GearUp - Order Confirmation #{order.id}"
        
        # Build product list
        product_list = ""
        for item in order.items.all():
            product_list += f"- {item.product.name} x {item.quantity} - Rs. {item.subtotal:,.2f}\n"
        
        message = f"""
Dear {order.customer.full_name},

Thank you for your order at GearUp!

Order Details:
--------------
Order ID: #{order.id}
Date: {order.created_at.strftime('%Y-%m-%d %H:%M')}

Products:
{product_list}

Total Amount: Rs. {order.total_amount:,.2f}

Delivery Address:
{order.delivery_address}

Contact Phone: {order.contact_phone}

{f"Additional Notes: {order.notes}" if order.notes else ""}

We will process your order shortly.

Thank you for shopping with GearUp!

Best regards,
The GearUp Team
        """
        
        print(f"[EMAIL] Sending email now...")
        send_mail(
            subject=subject,
            message=message,
            from_email=settings.EMAIL_HOST_USER,
            recipient_list=[order.customer.email],
            fail_silently=False,
        )
        
        print(f"[EMAIL] Email sent successfully for order #{order.id}")
        logger.info(f"Order confirmation email sent for order #{order.id}")
        return True
        
    except Exception as e:
        print(f"[EMAIL ERROR] Failed to send email for order #{order.id}: {str(e)}")
        logger.error(f"Failed to send order confirmation email for order #{order.id}: {str(e)}")
        return False
