from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from django.utils import timezone
from core.models import Service, Project, Product, BlogPost, Testimonial


class Command(BaseCommand):
    help = 'Seeds the database with a default admin and sample content'

    def handle(self, *args, **options):
        User = get_user_model()
        if not User.objects.filter(username='admin').exists():
            User.objects.create_superuser('admin', 'malobajoel011@gmail.com', 'admin')
            self.stdout.write(self.style.SUCCESS('Created default admin (admin / admin)'))
        else:
            self.stdout.write('Admin user already exists')

        if not Service.objects.exists():
            services = [
                Service(title='Custom Software Development', slug='custom-software-development', category='software', icon='code',
                        short_description='Tailored web, mobile, and desktop applications built around your goals.',
                        description='We design and build reliable software that fits your business. From MVPs to full-scale platforms, we handle discovery, UI/UX, development, testing, and deployment.',
                        price_label='From KES 30,000', featured=True, order=1),
                Service(title='Hardware Sourcing & Setup', slug='hardware-sourcing-setup', category='hardware', icon='cpu',
                        short_description='Laptops, desktops, networking gear, and office setups - sourced and configured.',
                        description='We help you pick the right hardware for your budget and workload. We handle sourcing, installation, configuration, and after-sales support.',
                        price_label='Custom quote', featured=True, order=2),
                Service(title='IT Consultation & Strategy', slug='it-consultation-strategy', category='consultation', icon='compass',
                        short_description='Clear, practical advice on systems, stack choices, and digital growth.',
                        description='Not sure what to build or buy? We audit your needs, recommend the right tools, and map a realistic plan that saves money and time.',
                        price_label='Free initial consult', featured=True, order=3),
                Service(title='AI & Automation Solutions', slug='ai-automation-solutions', category='ai', icon='bot',
                        short_description='Chatbots, workflow automation, and smart assistants for your business.',
                        description='We integrate AI where it actually helps - customer support bots, lead capture, document workflows, and smart internal tools.',
                        price_label='From KES 20,000', featured=True, order=4),
                Service(title='Maintenance & Tech Support', slug='maintenance-tech-support', category='software', icon='shield',
                        short_description='Ongoing support to keep your systems fast, secure, and running.',
                        description='Bug fixes, updates, monitoring, backups, and hands-on support for your software and hardware.',
                        price_label='Monthly plans', featured=False, order=5),
                Service(title='Networking & Office IT', slug='networking-office-it', category='hardware', icon='wifi',
                        short_description='Network setup, CCTV, printers, and complete office IT infrastructure.',
                        description='We plan and install reliable office networks, security systems, and peripherals so your team can work without friction.',
                        price_label='Site visit & quote', featured=False, order=6),
            ]
            Service.objects.bulk_create(services)
            self.stdout.write(self.style.SUCCESS(f'Created {len(services)} services'))

        if not Project.objects.exists():
            projects = [
                Project(title='BizFlow POS & Inventory', slug='bizflow-pos', platform='desktop',
                        summary='A fast desktop POS with inventory tracking, receipts, and offline support.',
                        description='Built for retail shops that need reliability even without internet. Includes sales reports, stock alerts, and M-Pesa reconciliation.',
                        image_url='https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&q=80',
                        technologies='Python, Django, Electron, SQLite', featured=True),
                Project(title='MediBook Clinic Portal', slug='medibook-clinic', platform='web',
                        summary='A web portal for appointments, patient records, and staff scheduling.',
                        description='Secure role-based access for doctors, nurses, and admins with analytics dashboards and SMS reminders.',
                        image_url='https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&q=80',
                        technologies='React, Django REST, PostgreSQL', featured=True),
                Project(title='FarmTrack Mobile', slug='farmtrack-mobile', platform='mobile',
                        summary='Mobile app for farmers to track produce, expenses, and market prices.',
                        description='Offline-first mobile app with Swahili/English support and simple charts for farm performance.',
                        image_url='https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=1200&q=80',
                        technologies='React Native, Django, REST API', featured=True),
                Project(title='ShopSwift E-Commerce', slug='shopswift-ecommerce', platform='web',
                        summary='A modern online store with cart, checkout, and admin product management.',
                        description='Responsive storefront with payment integration, order tracking, and a clean admin dashboard.',
                        image_url='https://images.unsplash.com/photo-1557821552-17105176677c?w=1200&q=80',
                        technologies='React, Django, Stripe/M-Pesa', featured=False),
                Project(title='EduLearn LMS', slug='edulearn-lms', platform='web',
                        summary='Learning management system for courses, quizzes, and student progress.',
                        description='Supports video lessons, assignments, certificates, and instructor analytics.',
                        image_url='https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=1200&q=80',
                        technologies='React, Django REST, PostgreSQL', featured=False),
                Project(title='FieldSales Companion', slug='fieldsales-companion', platform='mobile',
                        summary='Mobile companion for sales teams to log visits, orders, and leads.',
                        description='GPS-tagged visit logs, customer profiles, and real-time sync with the office dashboard.',
                        image_url='https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200&q=80',
                        technologies='Flutter, Django, REST API', featured=False),
            ]
            Project.objects.bulk_create(projects)
            self.stdout.write(self.style.SUCCESS(f'Created {len(projects)} projects'))

        if not Product.objects.exists():
            products = [
                Product(name='Business Laptop Pro (Intel i7)', slug='business-laptop-pro-intel-i7', category='hardware',
                        description='Reliable performance for work and development. 16GB RAM, 512GB SSD, 14 inch FHD. Configured and ready.',
                        price=85000, image_url='https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1200&q=80', featured=True),
                Product(name='Office Desktop Bundle', slug='office-desktop-bundle', category='hardware',
                        description='Complete desktop setup: CPU, 22 inch monitor, keyboard and mouse. Ideal for offices and schools.',
                        price=65000, image_url='https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=1200&q=80', featured=True),
                Product(name='Custom Business Website', slug='custom-business-website', category='software',
                        description='A professional, mobile-friendly website with contact forms, SEO basics, and admin editing.',
                        price=35000, image_url='https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80', featured=True),
                Product(name='AI Support Chatbot Setup', slug='ai-support-chatbot-setup', category='software',
                        description='A smart chatbot trained on your business info to answer customers and capture leads 24/7.',
                        price=25000, image_url='https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=1200&q=80', featured=False),
                Product(name='Networking Starter Kit', slug='networking-starter-kit', category='hardware',
                        description='Router, switches, and cabling for a small office network. Installation support available.',
                        price=28000, image_url='https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&q=80', featured=False),
            ]
            Product.objects.bulk_create(products)
            self.stdout.write(self.style.SUCCESS(f'Created {len(products)} products'))

        if not BlogPost.objects.exists():
            now = timezone.now()
            posts = [
                BlogPost(title='How to Choose the Right Laptop for Your Work in 2026', slug='choose-right-laptop-2026',
                         excerpt='A practical guide to picking a laptop that matches your workload and budget without overspending.',
                         content='Choosing a laptop is easier when you start with your workload.\n\nFor office work and browsing, an i5/Ryzen 5 with 8-16GB RAM is enough. For development, design, or heavy multitasking, aim for 16GB+ RAM and an SSD (512GB+). Battery life, keyboard comfort, and warranty matter as much as raw specs.\n\nAt Desayoell we help you match the machine to the job so you get value for every shilling. Reach out for a free recommendation.',
                         cover_image_url='https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&q=80',
                         category='Hardware', author_name='Desayoell Team', status='published', published_at=now),
                BlogPost(title='Web vs Mobile vs Desktop: Which App Does Your Business Need?',
                         slug='web-vs-mobile-vs-desktop',
                         excerpt='Each platform solves a different problem. Here is how to decide where to invest first.',
                         content='The right platform depends on your users and workflow.\n\nWeb apps are great for reach and easy updates. Mobile apps shine when you need on-the-go access, notifications, or camera/GPS features. Desktop apps are ideal for heavy workflows, offline use, and POS-style systems.\n\nWe often start with a web app MVP, then expand. Talk to us and we will map the best path for your idea.',
                         cover_image_url='https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200&q=80',
                         category='Software', author_name='Desayoell Team', status='published', published_at=now),
                BlogPost(title='What a Small Business AI Chatbot Can Actually Do',
                         slug='small-business-ai-chatbot',
                         excerpt='Cut response time and capture more leads with a bot that knows your business.',
                         content='A good chatbot answers common questions instantly, qualifies leads, and hands off to a human when needed.\n\nFor small businesses, this means faster replies on WhatsApp/web, fewer missed inquiries, and a consistent brand voice. The key is training it on your real services, prices, and process.\n\nDesayoell builds practical AI assistants that plug into your website and workflow.',
                         cover_image_url='https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&q=80',
                         category='AI', author_name='Desayoell Team', status='published', published_at=now),
            ]
            BlogPost.objects.bulk_create(posts)
            self.stdout.write(self.style.SUCCESS(f'Created {len(posts)} posts'))

        if not Testimonial.objects.exists():
            testimonials = [
                Testimonial(name='Grace W.', role='Owner', company='Grace Mart', quote='Desayoell set up our POS and network. Everything just works, and support is quick.', rating=5),
                Testimonial(name='Brian K.', role='Operations Lead', company='MediBook Clinic', quote='They delivered a clean web portal on time and explained every step. Highly recommended.', rating=5),
                Testimonial(name='Amina S.', role='Founder', company='FarmTrack', quote='The mobile app helped us organize our farm records. Great communication and value.', rating=5),
            ]
            Testimonial.objects.bulk_create(testimonials)
            self.stdout.write(self.style.SUCCESS(f'Created {len(testimonials)} testimonials'))

        self.stdout.write(self.style.SUCCESS('Seed complete.'))
