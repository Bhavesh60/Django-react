from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .models import Book, UserProfile, UserBooks
from .serializers import BookSerializer, UserProfileSerializer, UserBooksSerializer


class BookListCreate(APIView):
    def get(self, request):
        books = Book.objects.all()
        serializer = BookSerializer(books, many=True)
        return Response(serializer.data)

    def post(self, request):
        serializer = BookSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class BookDetail(APIView):
    def get(self, request, pk):
        try:
            book = Book.objects.get(pk=pk)
        except Book.DoesNotExist:
            return Response({"error": "Book not found"}, status=404)

        serializer = BookSerializer(book)
        return Response(serializer.data)

    def put(self, request, pk):
        try:
            book = Book.objects.get(pk=pk)
        except Book.DoesNotExist:
            return Response({"error": "Book not found"}, status=404)

        serializer = BookSerializer(book, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=400)

    def delete(self, request, pk):
        try:
            book = Book.objects.get(pk=pk)
        except Book.DoesNotExist:
            return Response({"error": "Book not found"}, status=404)

        book.delete()
        return Response(status=204)


class UserListCreate(APIView):
    def get(self, request):
        users = UserProfile.objects.all()
        serializer = UserProfileSerializer(users, many=True)
        return Response(serializer.data)

    def post(self, request):
        serializer = UserProfileSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=201)
        return Response(serializer.errors, status=400)


class UserDetail(APIView):
    def get(self, request, pk):
        try:
            user = UserProfile.objects.get(pk=pk)
        except UserProfile.DoesNotExist:
            return Response({"error": "User not found"}, status=404)

        serializer = UserProfileSerializer(user)
        return Response(serializer.data)

    def put(self, request, pk):
        try:
            user = UserProfile.objects.get(pk=pk)
        except UserProfile.DoesNotExist:
            return Response({"error": "User not found"}, status=404)

        serializer = UserProfileSerializer(user, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=400)

    def delete(self, request, pk):
        try:
            user = UserProfile.objects.get(pk=pk)
        except UserProfile.DoesNotExist:
            return Response({"error": "User not found"}, status=404)

        user.delete()
        return Response(status=204)



class UserBooksListCreate(APIView):
    def get(self, request):
        data = UserBooks.objects.all()
        serializer = UserBooksSerializer(data, many=True)
        return Response(serializer.data)

    def post(self, request):
        serializer = UserBooksSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=201)
        return Response(serializer.errors, status=400)


class UserBooksDetail(APIView):
    def get(self, request, pk):
        try:
            ub = UserBooks.objects.get(pk=pk)
        except UserBooks.DoesNotExist:
            return Response({"error": "Record not found"}, status=404)

        serializer = UserBooksSerializer(ub)
        return Response(serializer.data)

    def put(self, request, pk):
        try:
            ub = UserBooks.objects.get(pk=pk)
        except UserBooks.DoesNotExist:
            return Response({"error": "Record not found"}, status=404)

        serializer = UserBooksSerializer(ub, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=400)

    def delete(self, request, pk):
        try:
            ub = UserBooks.objects.get(pk=pk)
        except UserBooks.DoesNotExist:
            return Response({"error": "Record not found"}, status=404)

        ub.delete()
        return Response(status=204)
