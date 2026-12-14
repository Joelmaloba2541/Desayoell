from django.conf import settings
from django.db.models import Q
from django.utils import timezone
from rest_framework import viewsets, mixins, status
from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import Service, Project, Product, BlogPost, Testimonial, Inquiry
from .serializers import (
    ServiceSerializer, ProjectSerializer, ProductSerializer,
    BlogPostSerializer, BlogPostListSerializer, TestimonialSerializer,
    InquirySerializer, ChatRequestSerializer,
)


class ServiceViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Service.objects.all()
    serializer_class = ServiceSerializer
    lookup_field = 'slug'

    def get_queryset(self):
        qs = super().get_queryset()
        category = self.request.query_params.get('category')
        featured = self.request.query_params.get('featured')
        if category:
            qs = qs.filter(category=category)
        if featured == 'true':
            qs = qs.filter(featured=True)
        return qs


class ProjectViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Project.objects.all()
    serializer_class = ProjectSerializer
    lookup_field = 'slug'

    def get_queryset(self):
        qs = super().get_queryset()
        platform = self.request.query_params.get('platform')
        featured = self.request.query_params.get('featured')
        q = self.request.query_params.get('q')
        if platform:
            qs = qs.filter(platform=platform)
        if featured == 'true':
            qs = qs.filter(featured=True)
        if q:
            qs = qs.filter(Q(title__icontains=q) | Q(summary__icontains=q) | Q(technologies__icontains=q))
        return qs


class ProductViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Product.objects.filter(in_stock=True)
    serializer_class = ProductSerializer
    lookup_field = 'slug'

    def get_queryset(self):
        qs = super().get_queryset()
        category = self.request.query_params.get('category')
        featured = self.request.query_params.get('featured')
        if category:
            qs = qs.filter(category=category)
        if featured == 'true':
            qs = qs.filter(featured=True)
        return qs


class BlogPostViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = BlogPost.objects.filter(status='published')
    lookup_field = 'slug'

    def get_serializer_class(self):
        if self.action == 'list':
            return BlogPostListSerializer
        return BlogPostSerializer

    def get_queryset(self):
        qs = super().get_queryset()
        category = self.request.query_params.get('category')
        q = self.request.query_params.get('q')
        if category:
            qs = qs.filter(category__iexact=category)
        if q:
            qs = qs.filter(Q(title__icontains=q) | Q(excerpt__icontains=q) | Q(content__icontains=q))
        return qs


class TestimonialViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Testimonial.objects.filter(featured=True)
    serializer_class = TestimonialSerializer


class InquiryViewSet(mixins.CreateModelMixin, viewsets.GenericViewSet):
    queryset = Inquiry.objects.all()
    serializer_class = InquirySerializer


def _match_any(text, keywords):
    return any(k in text for k in keywords)


def generate_bot_reply(message, history=None):
    text = (message or '').lower().strip()
    name = settings.BUSINESS_NAME
    email = settings.BUSINESS_EMAIL
    phone = settings.BUSINESS_PHONE
    wa = settings.BUSINESS_WHATSAPP
    contact_line = f"You can reach us at {phone} (call/WhatsApp) or {email}."

    if not text:
        return "Hi! I'm the Desayoell assistant. Tell me what you need help with - software, hardware, consultation, or buying a product."

    greetings = ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening']
    if _match_any(text, greetings) and len(text.split()) <= 6:
        return (
            f"Hello! Welcome to {name}. I can help you with software projects, hardware solutions, "
            f"IT consultation, product recommendations, or getting a quote. What are you looking to build or buy?"
        )

    if _match_any(text, ['contact', 'reach', 'phone', 'email', 'whatsapp', 'call', 'talk to', 'human']):
        return (
            f"Absolutely. {contact_line} "
            f"For the fastest response, WhatsApp us here: https://wa.me/{wa}. "
            "If you share a bit about your project, I can also point you to the right service."
        )

    if _match_any(text, ['price', 'cost', 'quote', 'how much', 'budget', 'charge', 'rates']):
        return (
            "Pricing depends on scope, timeline, and complexity. "
            "For software projects we usually start with a quick discovery call and then share a clear quote. "
            "For hardware/products, tell me what you need (laptop, desktop, accessories, networking, etc.) and your budget range. "
            f"{contact_line}"
        )

    if _match_any(text, ['web', 'website', 'web app', 'react', 'django', 'ecommerce', 'portal', 'dashboard']):
        return (
            "We build modern web apps and websites (business sites, portals, dashboards, e-commerce, and custom systems). "
            "Our stack includes React and Django, with secure APIs and scalable deployment. "
            "If you tell me your goal, target users, and timeline, I can suggest the best approach and next steps."
        )

    if _match_any(text, ['mobile', 'android', 'ios', 'app', 'phone app']):
        # avoid catching generic "app" too aggressively when other intents matched; but here it's useful
        if _match_any(text, ['mobile', 'android', 'ios', 'phone app']) or ('app' in text and not _match_any(text, ['web app'])):
            return (
                "We build mobile apps for Android and iOS, from MVPs to full production apps. "
                "We can handle UI/UX, backend APIs, deployment, and maintenance. "
                "Share the app idea and key features you want, and we'll recommend a roadmap."
            )

    if _match_any(text, ['desktop', 'computer app', 'windows app', 'pos', 'offline']):
        return (
            "We also build desktop/computer applications (Windows tools, POS systems, offline-first apps, and business automation). "
            "Tell me what the app should do and who will use it, and I can suggest a practical solution."
        )

    if _match_any(text, ['hardware', 'laptop', 'computer', 'desktop', 'printer', 'network', 'cctv', 'accessories', 'buy']):
        return (
            "We help you choose and buy the right hardware for your needs - laptops, desktops, networking gear, accessories, and office setups. "
            "We also offer setup, troubleshooting, and maintenance. "
            f"Tell me what you're looking for and your budget, or contact us directly: {contact_line}"
        )

    if _match_any(text, ['consult', 'advice', 'recommend', 'strategy', 'which', 'best', 'help me choose']):
        return (
            "We offer software and hardware consultation. "
            "We can help you choose the right tech stack, architecture, devices, or digital strategy based on your goals and budget. "
            "Share your situation (business type, current challenge, and budget) and I'll give you a starting recommendation. "
            f"You can also book a consult via {email} or {phone}."
        )

    if _match_any(text, ['ai', 'chatbot', 'automation', 'machine learning', 'smart']):
        return (
            "We build practical AI solutions like chatbots, workflow automation, and smart assistants tailored to your business. "
            "This bot is an example of what we can deploy for customer support and lead capture. "
            "If you describe your use case, I can suggest an AI feature set that fits."
        )

    if _match_any(text, ['support', 'fix', 'repair', 'broken', 'issue', 'problem', 'not working']):
        return (
            "Sorry to hear you're having an issue. We provide tech support for software and hardware problems. "
            f"Please describe the issue and your device/app details. For urgent help, call or WhatsApp {phone}."
        )

    if _match_any(text, ['thank', 'thanks', 'asante']):
        return f"You're welcome! If you need anything else, I'm here to help. {contact_line}"

    # Context-aware fallback: suggest based on recent messages
    recent = " ".join([m.get('content', '') for m in (history or [])[-3:]]).lower()
    if 'project' in recent or 'build' in recent:
        return (
            "Got it. To give you the best recommendation, could you share: (1) what you want to build, "
            "(2) your timeline, and (3) your budget range? "
            f"Or reach out directly at {phone} / {email} for a quick consult."
        )

    return (
        "I can help with software development (web/mobile/desktop), hardware buying & setup, IT consultation, and AI solutions. "
        "Tell me a bit more about what you need, and I'll guide you. "
        f"For direct assistance: {phone} | {email}."
    )


@api_view(['POST'])
def chat_bot(request):
    serializer = ChatRequestSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    message = serializer.validated_data['message']
    history = serializer.validated_data.get('history', [])
    reply = generate_bot_reply(message, history)
    return Response({
        'reply': reply,
        'meta': {
            'business': settings.BUSINESS_NAME,
            'email': settings.BUSINESS_EMAIL,
            'phone': settings.BUSINESS_PHONE,
            'whatsapp': settings.BUSINESS_WHATSAPP,
            'timestamp': timezone.now().isoformat(),
        }
    })


@api_view(['GET'])
def site_meta(request):
    return Response({
        'name': settings.BUSINESS_NAME,
        'tagline': 'Smart software, reliable hardware, real results.',
        'email': settings.BUSINESS_EMAIL,
        'phone': settings.BUSINESS_PHONE,
        'whatsapp': settings.BUSINESS_WHATSAPP,
        'whatsapp_link': f"https://wa.me/{settings.BUSINESS_WHATSAPP}",
        'location': 'Nairobi, Kenya',
        'services_summary': [
            'Custom software development',
            'Hardware sourcing & setup',
            'IT consultation & strategy',
            'AI-powered business solutions',
        ],
    })


@api_view(['GET'])
def stats(request):
    return Response({
        'projects': Project.objects.count(),
        'services': Service.objects.count(),
        'products': Product.objects.filter(in_stock=True).count(),
        'posts': BlogPost.objects.filter(status='published').count(),
        'satisfaction': 98,
    })
