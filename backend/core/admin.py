from django.contrib import admin
from .models import Service, Project, Product, BlogPost, Testimonial, Inquiry, SiteSetting


@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = ('title', 'category', 'featured', 'order', 'updated_at')
    list_filter = ('category', 'featured')
    search_fields = ('title', 'description')
    prepopulated_fields = {'slug': ('title',)}


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ('title', 'platform', 'featured', 'created_at')
    list_filter = ('platform', 'featured')
    search_fields = ('title', 'summary', 'technologies')
    prepopulated_fields = {'slug': ('title',)}


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ('name', 'category', 'price', 'currency', 'in_stock', 'featured')
    list_filter = ('category', 'in_stock', 'featured')
    search_fields = ('name', 'description')
    prepopulated_fields = {'slug': ('name',)}


@admin.register(BlogPost)
class BlogPostAdmin(admin.ModelAdmin):
    list_display = ('title', 'category', 'status', 'published_at', 'author_name')
    list_filter = ('status', 'category')
    search_fields = ('title', 'excerpt', 'content')
    prepopulated_fields = {'slug': ('title',)}


@admin.register(Testimonial)
class TestimonialAdmin(admin.ModelAdmin):
    list_display = ('name', 'company', 'rating', 'featured', 'created_at')
    list_filter = ('featured', 'rating')
    search_fields = ('name', 'company', 'quote')


@admin.register(Inquiry)
class InquiryAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'service_interest', 'status', 'created_at')
    list_filter = ('status', 'service_interest')
    search_fields = ('name', 'email', 'message')
    readonly_fields = ('created_at', 'updated_at')


@admin.register(SiteSetting)
class SiteSettingAdmin(admin.ModelAdmin):
    list_display = ('key', 'value')
    search_fields = ('key',)
