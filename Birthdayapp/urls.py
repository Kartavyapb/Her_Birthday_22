from django.urls import path
from . import views

urlpatterns = [
    path('', views.index, name='index'),
    path('gallery/', views.gallery, name='gallery'),
    path('message/', views.message, name='message'),
    path('Propose/', views.propose, name='propose'),
    path('gallery/', views.gallery, name='gallery'),
    path('Video/', views.video_page, name='video_page'),
    path('Anime/', views.anime_page, name='anime_page'),
]