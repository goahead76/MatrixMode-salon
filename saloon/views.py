from django.shortcuts import render

def home(request):
    return render(request, 'home.html', {'active_page': 'home'})

def about(request):
    return render(request, 'about.html', {'active_page': 'about'})

def services(request):
    return render(request, 'services.html', {'active_page': 'services'})

def gallery(request):
    # return render(request, 'gallery.html', {'active_page': 'gallery'})
    pass

def contact(request):
    return render(request, 'contact.html', {'active_page': 'contact'})