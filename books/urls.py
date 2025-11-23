from django.urls import path
from .views import (
    BookListCreate, BookDetail,
    UserListCreate, UserDetail,
    UserBooksListCreate, UserBooksDetail
)

urlpatterns = [
   
    path("books/", BookListCreate.as_view()),
    path("books/<int:pk>/", BookDetail.as_view()),

 
    path("users/", UserListCreate.as_view()),
    path("users/<int:pk>/", UserDetail.as_view()),

   
    path("userbooks/", UserBooksListCreate.as_view()),
    path("userbooks/<int:pk>/", UserBooksDetail.as_view()),
]
