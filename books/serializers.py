from rest_framework import serializers
from .models import Book, UserProfile, UserBooks

class UserProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserProfile
        fields = '__all__'


class BookSerializer(serializers.ModelSerializer):
    class Meta:
        model = Book
        fields = '__all__'


class UserBooksSerializer(serializers.ModelSerializer):
    user = UserProfileSerializer(read_only=True)
    book = BookSerializer(read_only=True)

    user_id = serializers.PrimaryKeyRelatedField(
        queryset=UserProfile.objects.all(), source='user', write_only=True
    )
    book_id = serializers.PrimaryKeyRelatedField(
        queryset=Book.objects.all(), source='book', write_only=True
    )

    class Meta:
        model = UserBooks
        fields = ['id', 'user', 'book', 'issued_date', 'user_id', 'book_id']
