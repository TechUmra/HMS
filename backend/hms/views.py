from rest_framework.response import Response
from rest_framework.decorators import api_view
from django.shortcuts import render


@api_view(['GET'])
def api_root(request):
    # Return JSON for API clients, HTML for browsers
    if request.accepted_renderer.format == 'html' or 'text/html' in request.META.get('HTTP_ACCEPT', ''):
        return render(request, 'backend_home.html', {
            'endpoints': {
                'patients': '/api/patients/',
                'doctors': '/api/doctors/',
                'appointments': '/api/appointments/',
                'billings': '/api/billings/',
                'admin': '/admin/',
            },
            'title': 'Medi Track — Backend',
            'quote': 'Caring with heart — Data with precision.'
        })

    return Response({
        'message': 'HMS API v1',
        'endpoints': {
            'patients': '/api/patients/',
            'doctors': '/api/doctors/',
            'appointments': '/api/appointments/',
            'billings': '/api/billings/',
            'admin': '/admin/',
        }
    })


def backend_home(request):
    return render(request, 'backend_home.html', {
        'endpoints': {
            'patients': '/api/patients/',
            'doctors': '/api/doctors/',
            'appointments': '/api/appointments/',
            'billings': '/api/billings/',
            'admin': '/admin/',
        },
        'title': 'Medi Track — Backend',
        'quote': 'Caring with heart — Data with precision.'
    })
