from rest_framework import serializers
from .models import Product, Reservation, FutureIdea, Testimonial


class ProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = "__all__"


class ReservationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Reservation
        fields = "__all__"


class FutureIdeaSerializer(serializers.ModelSerializer):
    class Meta:
        model = FutureIdea
        fields = "__all__"


class TestimonialSerializer(serializers.ModelSerializer):
    class Meta:
        model = Testimonial
        fields = "__all__"