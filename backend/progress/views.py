from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from .models import StudentProgress
from .serializers import StudentProgressSerializer


class MyProgressView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        progress, created = StudentProgress.objects.get_or_create(
            student=request.user
        )

        serializer = StudentProgressSerializer(progress)

        return Response(serializer.data)