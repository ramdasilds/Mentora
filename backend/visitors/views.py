from django.db import IntegrityError
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.db.models import Sum
from .models import Visitor


class VisitorCountView(APIView):

    authentication_classes = []
    permission_classes = []

    def get_client_ip(self, request):

        forwarded_for = request.META.get(
            "HTTP_X_FORWARDED_FOR"
        )

        if forwarded_for:
            return forwarded_for.split(",")[0].strip()

        return request.META.get(
            "REMOTE_ADDR"
        )

    def get(self, request):

        ip_address = self.get_client_ip(request)

        if not ip_address:
            return Response(
                {
                    "count": Visitor.objects.count()
                },
                status=status.HTTP_200_OK
            )

        try:

            visitor, created = Visitor.objects.get_or_create(
                ip_address=ip_address
            )

            if not created:
                visitor.visit_count += 1
                visitor.save(
                    update_fields=[
                        "visit_count",
                        "last_visit",
                    ]
                )

        except IntegrityError:

            # Race condition protection
            visitor = Visitor.objects.get(
                ip_address=ip_address
            )

            visitor.visit_count += 1

            visitor.save(
                update_fields=[
                    "visit_count",
                    "last_visit",
                ]
            )

        total_visitors = Visitor.objects.aggregate(
    total=Sum("visit_count")
)["total"] or 0
        return Response(
            {
                "count": total_visitors
            },
            status=status.HTTP_200_OK
        )