from urllib.parse import parse_qs

from channels.db import database_sync_to_async
from rest_framework_simplejwt.tokens import AccessToken

from accounts.models import User


@database_sync_to_async
def get_user(token):

    try:

        access = AccessToken(token)

        user = User.objects.get(id=access["user_id"])

        return user

    except Exception:

        return None


class JWTAuthMiddleware:

    def __init__(self, app):
        self.app = app

    async def __call__(self, scope, receive, send):

        query_string = parse_qs(
            scope["query_string"].decode()
        )

        token = query_string.get("token")

        if token:

            scope["user"] = await get_user(token[0])

        else:

            scope["user"] = None

        return await self.app(scope, receive, send)