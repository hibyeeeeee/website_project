class Testimonial(models.Model):
    name = models.CharField(
        max_length=100
    )

    message = models.TextField()

    rating = models.PositiveSmallIntegerField()

    approved = models.BooleanField(
        default=False
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):
        return f"{self.name} ({self.rating}/5)"