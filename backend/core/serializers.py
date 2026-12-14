from rest_framework import serializers
from .models import Service, Project, Product, BlogPost, Testimonial, Inquiry


class ServiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Service
        fields = ['id', 'title', 'slug', 'category', 'short_description', 'description', 'icon', 'price_label', 'featured', 'order']


class ProjectSerializer(serializers.ModelSerializer):
    tech_list = serializers.ListField(child=serializers.CharField(), read_only=True)

    class Meta:
        model = Project
        fields = ['id', 'title', 'slug', 'platform', 'summary', 'description', 'image_url', 'demo_url', 'repo_url', 'technologies', 'tech_list', 'featured', 'created_at']


class ProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = ['id', 'name', 'slug', 'category', 'description', 'price', 'currency', 'image_url', 'in_stock', 'featured']


class BlogPostSerializer(serializers.ModelSerializer):
    class Meta:
        model = BlogPost
        fields = ['id', 'title', 'slug', 'excerpt', 'content', 'cover_image_url', 'category', 'author_name', 'status', 'published_at', 'created_at']


class BlogPostListSerializer(serializers.ModelSerializer):
    class Meta:
        model = BlogPost
        fields = ['id', 'title', 'slug', 'excerpt', 'cover_image_url', 'category', 'author_name', 'published_at', 'created_at']


class TestimonialSerializer(serializers.ModelSerializer):
    class Meta:
        model = Testimonial
        fields = ['id', 'name', 'role', 'company', 'quote', 'rating', 'avatar_url', 'featured']


class InquirySerializer(serializers.ModelSerializer):
    class Meta:
        model = Inquiry
        fields = ['id', 'name', 'email', 'phone', 'service_interest', 'budget', 'message', 'status', 'source', 'created_at']
        read_only_fields = ['status', 'created_at']


class ChatRequestSerializer(serializers.Serializer):
    message = serializers.CharField(max_length=2000)
    history = serializers.ListField(child=serializers.DictField(), required=False)
