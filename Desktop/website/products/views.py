from rest_framework import generics, status
from rest_framework.response import Response
from django.core.mail import send_mail
from rest_framework.parsers import MultiPartParser, FormParser

from .models import Product, Reservation, FutureIdea, Testimonial
from .serializers import (
    ProductSerializer,
    ReservationSerializer,
    FutureIdeaSerializer,
    TestimonialSerializer
)


# PRODUCTS
class ProductListView(generics.ListAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    
class ProductDetailView(generics.RetrieveAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer


# RESERVATIONS
class ReservationCreateView(generics.CreateAPIView):
    queryset = Reservation.objects.all()
    serializer_class = ReservationSerializer

    def create(self, request, *args, **kwargs):
        product_id = request.data.get("product")
        quantity = int(request.data.get("quantity", 1))
        order_type = request.data.get("order_type", "normal")

        # validate product
        try:
            product = Product.objects.get(id=product_id)
        except Product.DoesNotExist:
            return Response({"error": "Product not found"}, status=404)

        # stock logic
        if order_type == "normal":
            if product.stock < quantity:
                return Response({"error": "Not enough stock"}, status=400)

            product.stock -= quantity
            product.save()

        # validate serializer FIRST
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        reservation = serializer.save()

        # -------------------------
        # OWNER EMAIL (SAFE)
        # -------------------------
        try:
            send_mail(
                subject="New Reservation 🔥",
                message=f"""
New order received:

Product: {product.name}
Type: {order_type}
Customer: {reservation.customer_name}
Email: {reservation.email}
Phone: {reservation.phone}
Quantity: {reservation.quantity}
Notes: {reservation.notes}
""",
                from_email="your_email@gmail.com",
                recipient_list=["your_email@gmail.com"],
                fail_silently=True,
            )
        except Exception as e:
            print("OWNER EMAIL FAILED:", e)

        # -------------------------
        # CLIENT EMAIL (SAFE)
        # -------------------------
        if reservation.email:
            try:
                msg = (
                    "Your order is confirmed."
                    if order_type == "normal"
                    else "Your preorder has been received. We will start crafting soon."
                )

                send_mail(
                    subject="Reservation received ✨",
                    message=f"""
Hi {reservation.customer_name},

{msg}

Product: {product.name}
Quantity: {reservation.quantity}

We’ll contact you soon.
""",
                    from_email="your_email@gmail.com",
                    recipient_list=[reservation.email],
                    fail_silently=True,
                )
            except Exception as e:
                print("CLIENT EMAIL FAILED:", e)

        return Response(serializer.data, status=201)


from rest_framework.views import APIView

class ReservationStatusUpdateView(APIView):
    def patch(self, request, pk):
        try:
            reservation = Reservation.objects.get(id=pk)
        except Reservation.DoesNotExist:
            return Response({"error": "Not found"}, status=404)

        status_value = request.data.get("status")

        if status_value not in ["pending", "approved", "rejected"]:
            return Response({"error": "Invalid status"}, status=400)

        reservation.status = status_value
        reservation.save()

        return Response({"message": "Status updated"})
    
# RESERVATION LIST
class ReservationListView(generics.ListAPIView):
    queryset = Reservation.objects.all().order_by("-created_at")
    serializer_class = ReservationSerializer


# FUTURE IDEAS
class FutureIdeaCreateView(generics.CreateAPIView):
    queryset = FutureIdea.objects.all()
    serializer_class = FutureIdeaSerializer
    parser_classes = (MultiPartParser, FormParser)

    def perform_create(self, serializer):
        serializer.save(status="pending")
    
class FutureIdeaListView(generics.ListAPIView):
    queryset = FutureIdea.objects.filter(status="approved").order_by("-created_at")
    serializer_class = FutureIdeaSerializer



# TESTIMONIALS
class TestimonialListView(generics.ListAPIView):
    queryset = Testimonial.objects.filter(approved=True)
    serializer_class = TestimonialSerializer


class TestimonialCreateView(generics.CreateAPIView):
    queryset = Testimonial.objects.all()
    serializer_class = TestimonialSerializer
    
class ProductDetailView(generics.RetrieveAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer