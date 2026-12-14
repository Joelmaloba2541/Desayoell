from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    ServiceViewSet, ProjectViewSet, ProductViewSet,
    BlogPostViewSet, TestimonialViewSet, InquiryViewSet,
    chat_bot, site_meta, stats,
)

router = DefaultRouter()
router.register(r'services', ServiceViewSet, basename='service')
router.register(r'projects', ProjectViewSet, basename='project')
router.register(r'products', ProductViewSet, basename='product')
router.register(r'posts', BlogPostViewSet, basename='post')
router.register(r'testimonials', TestimonialViewSet, basename='testimonial')
router.register(r'inquiries', InquiryViewSet, basename='inquiry')

urlpatterns = [
    path('', include(router.urls)),
    path('chat/', chat_bot, name='chat-bot'),
    path('meta/', site_meta, name='site-meta'),
    path('stats/', stats, name='stats'),
]
