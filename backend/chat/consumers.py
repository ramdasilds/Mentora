import json

from channels.generic.websocket import AsyncWebsocketConsumer
from channels.db import database_sync_to_async

from .models import Message
from bookings.models import Booking


class ChatConsumer(AsyncWebsocketConsumer):

    async def connect(self):

        self.booking_id = self.scope["url_route"]["kwargs"]["booking_id"]
        self.room_group_name = f"chat_{self.booking_id}"

        await self.channel_layer.group_add(
            self.room_group_name,
            self.channel_name
        )

        await self.accept()

    async def disconnect(self, close_code):

        await self.channel_layer.group_discard(
            self.room_group_name,
            self.channel_name
        )

    async def receive(self, text_data):

        data = json.loads(text_data)

        message = data["message"]

        # Login user
        user = self.scope["user"]

        # Database me save karo
        await self.save_message(user, message)

        sender_name = user.get_full_name() or user.username

        # Sab clients ko bhejo
        await self.channel_layer.group_send(
            self.room_group_name,
            {
                "type": "chat_message",
                "message": message,
                "sender_name": sender_name,
            }
        )

    async def chat_message(self, event):

        await self.send(
            text_data=json.dumps({
                "message": event["message"],
                "sender_name": event["sender_name"],
            })
        )

    @database_sync_to_async
    def save_message(self, user, message):

        booking = Booking.objects.get(id=self.booking_id)

        Message.objects.create(
            booking=booking,
            sender=user,
            message=message
        )