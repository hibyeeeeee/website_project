from django.contrib import admin
from .models import (
    Product,
    Reservation,
    FutureIdea,
    Testimonial,
)


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ("name", "price", "stock")
    search_fields = ("name",)


@admin.register(Reservation)
class ReservationAdmin(admin.ModelAdmin):
    list_display = (
        "customer_name",
        "product",
        "quantity",
        "order_type",
        "status",
        "created_at",
    )

    search_fields = (
        "customer_name",
        "email",
    )

    list_filter = (
        "status",
        "order_type",
        "created_at",
    )


@admin.register(FutureIdea)
class FutureIdeaAdmin(admin.ModelAdmin):
    list_display = (
        "title",
        "submitted_by",
        "status",
    )

    list_filter = (
        "status",
    )

@admin.register(Testimonial)
class TestimonialAdmin(admin.ModelAdmin):
    list_display = (
        "name",
        "rating",
        "approved",
        "created_at",
    )

    list_filter = (
        "approved",
        "rating",
    )

    search_fields = (
        "name",
    )