from django.shortcuts import render
from .models import Memory

def index(request):
    return render(request, 'Birthdayapp/index.html')

def gallery(request):
    memories = Memory.objects.all()
    return render(request, 'Birthdayapp/gallery.html', {'memories': memories})

def message(request):
    return render(request, 'Birthdayapp/message.html')

def propose(request):
    return render(request, 'Birthdayapp/propose.html')

def gallery(request):
    return render(request, 'Birthdayapp/gallery.html')

def video_page(request):
    return render(request, 'Birthdayapp/video.html')

def anime_page(request):
    return render(request, 'Birthdayapp/anime.html')