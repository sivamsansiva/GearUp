from django.core.management.base import BaseCommand
from products.models import Product


class Command(BaseCommand):
    help = 'Seed the database with 15 tech products'

    def handle(self, *args, **kwargs):
        products = [
            {
                "name": "MacBook Pro 14\"",
                "description": "Apple M3 Pro chip, 18GB RAM, 512GB SSD, stunning Liquid Retina XDR display.",
                "price": 599700.00,
                "image": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400",
                "stock": 25,
                "category": "Laptops"
            },
            {
                "name": "iPhone 15 Pro Max",
                "description": "A17 Pro chip, 256GB, titanium design, ProMotion display, advanced camera system.",
                "price": 359700.00,
                "image": "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400",
                "stock": 50,
                "category": "Smartphones"
            },
            {
                "name": "Sony WH-1000XM5",
                "description": "Industry-leading noise cancellation, 30-hour battery, premium sound quality.",
                "price": 104700.00,
                "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
                "stock": 100,
                "category": "Audio"
            },
            {
                "name": "Samsung Galaxy S24 Ultra",
                "description": "Snapdragon 8 Gen 3, 200MP camera, S Pen included, AI-powered features.",
                "price": 389700.00,
                "image": "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400",
                "stock": 40,
                "category": "Smartphones"
            },
            {
                "name": "Dell XPS 15",
                "description": "Intel Core i7, 16GB RAM, 512GB SSD, 15.6\" 4K OLED display.",
                "price": 449700.00,
                "image": "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400",
                "stock": 30,
                "category": "Laptops"
            },
            {
                "name": "iPad Pro 12.9\"",
                "description": "M2 chip, 256GB, Liquid Retina XDR display, Face ID, Apple Pencil support.",
                "price": 329700.00,
                "image": "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400",
                "stock": 35,
                "category": "Tablets"
            },
            {
                "name": "ASUS ROG Strix G16",
                "description": "Intel Core i9, RTX 4070, 32GB RAM, 1TB SSD, 165Hz gaming display.",
                "price": 539700.00,
                "image": "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400",
                "stock": 20,
                "category": "Gaming"
            },
            {
                "name": "Apple Watch Ultra 2",
                "description": "Titanium case, GPS + Cellular, 72-hour battery, precision dual-frequency GPS.",
                "price": 239700.00,
                "image": "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=400",
                "stock": 60,
                "category": "Wearables"
            },
            {
                "name": "Logitech MX Master 3S",
                "description": "Wireless mouse, 8K DPI, quiet clicks, MagSpeed scroll, multi-device support.",
                "price": 29700.00,
                "image": "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400",
                "stock": 150,
                "category": "Accessories"
            },
            {
                "name": "Samsung 49\" Odyssey G9",
                "description": "DQHD 5120x1440, 240Hz, 1ms response, HDR1000, curved gaming monitor.",
                "price": 389700.00,
                "image": "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400",
                "stock": 15,
                "category": "Monitors"
            },
            {
                "name": "Razer BlackWidow V4",
                "description": "Mechanical gaming keyboard, RGB Chroma, dedicated media keys, wrist rest.",
                "price": 50700.00,
                "image": "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400",
                "stock": 80,
                "category": "Accessories"
            },
            {
                "name": "AirPods Pro 2",
                "description": "Active noise cancellation, spatial audio, MagSafe charging case, H2 chip.",
                "price": 74700.00,
                "image": "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=400",
                "stock": 120,
                "category": "Audio"
            },
            {
                "name": "Nintendo Switch OLED",
                "description": "7\" OLED screen, enhanced audio, 64GB storage, adjustable stand.",
                "price": 104700.00,
                "image": "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=400",
                "stock": 45,
                "category": "Gaming"
            },
            {
                "name": "GoPro Hero 12 Black",
                "description": "5.3K video, HyperSmooth 6.0, waterproof, HDR photo, live streaming.",
                "price": 119700.00,
                "image": "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400",
                "stock": 55,
                "category": "Cameras"
            },
            {
                "name": "Samsung T7 Shield 2TB",
                "description": "Portable SSD, 1050MB/s, IP65 rated, drop-resistant, USB 3.2.",
                "price": 53700.00,
                "image": "https://images.unsplash.com/photo-1531492746076-161ca9bcad58?w=400",
                "stock": 200,
                "category": "Storage"
            },
        ]

        for product_data in products:
            product, created = Product.objects.get_or_create(
                name=product_data['name'],
                defaults=product_data
            )
            if created:
                self.stdout.write(self.style.SUCCESS(f'Created product: {product.name}'))
            else:
                self.stdout.write(self.style.WARNING(f'Product already exists: {product.name}'))

        self.stdout.write(self.style.SUCCESS(f'Successfully seeded {len(products)} products'))
