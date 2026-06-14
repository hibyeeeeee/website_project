from django.urls import path
from .views import (
    ProductListView,
    ProductDetailView,

    ReservationCreateView,
    ReservationListView,
    ReservationStatusUpdateView,

    FutureIdeaCreateView,
    FutureIdeaListView,

    TestimonialListView,
    TestimonialCreateView,
)

urlpatterns = [
    # PRODUCTS
    path("products/", ProductListView.as_view()),
    path("products/<int:pk>/", ProductDetailView.as_view()),

    # RESERVATIONS
    path("reserve/", ReservationCreateView.as_view()),
    path("reservations/", ReservationListView.as_view()),
    path("reservations/<int:pk>/status/", ReservationStatusUpdateView.as_view()),

    # IDEAS
    path("ideas/", FutureIdeaListView.as_view()),
    path("ideas/create/", FutureIdeaCreateView.as_view()),

    # TESTIMONIALS
    path("testimonials/", TestimonialListView.as_view()),
    path("testimonials/create/", TestimonialCreateView.as_view()),
]