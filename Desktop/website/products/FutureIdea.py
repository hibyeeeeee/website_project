class FutureIdea(models.Model):
    STATUS_CHOICES = [
        ("pending", "Pending"),
        ("atelier", "In the Atelier"),
        ("released", "Released"),
        ("declined", "Declined"),
    ]

    title = models.CharField(
        max_length=200
    )

    description = models.TextField()

    inspiration_image = models.ImageField(
        upload_to="future_ideas/"
    )

    submitted_by = models.CharField(
        max_length=100,
        blank=True
    )

    email = models.EmailField(
        blank=True
    )

    approved = models.BooleanField(
        default=False
    )

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="pending"
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):
        return self.title