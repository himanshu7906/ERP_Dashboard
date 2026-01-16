// ERP System Main JavaScript
// Professional business management platform with advanced interactions

class ERPSystem {
    constructor() {
        this.data = this.generateMockData();
        this.charts = {};
        this.animations = {};
        this.init();
    }

    init() {
        this.initParticleBackground();
        this.initTextAnimations();
        this.initCounters();
        this.initCharts();
        this.initInteractions();
        this.initScrollAnimations();
        this.initTypedText();
        this.initNavigation();
    }

    generateMockData() {
        return {
            dashboard: {
                kpis: {
                    revenue: 847200,
                    orders: 1247,
                    customers: 342,
                    conversion: 94.7
                },
                revenueData: this.generateRevenueData(),
                salesData: this.generateSalesData(),
                productData: this.generateProductData(),
                activities: [
                    { id: 1, user: 'avatar-2.jpg', type: 'order', title: 'New order received', detail: 'Order #1247 - $2,340', time: '2m ago' },
                    { id: 2, user: 'avatar-3.jpg', type: 'inventory', title: 'Inventory alert', detail: 'Product SKU-445 low stock', time: '5m ago' },
                    { id: 3, user: 'avatar-4.jpg', type: 'payment', title: 'Payment processed', detail: 'Invoice #892 paid', time: '12m ago' },
                    { id: 4, user: 'avatar-5.jpg', type: 'customer', title: 'New customer', detail: 'Tech Solutions Inc.', time: '18m ago' },
                    { id: 5, user: 'avatar-6.jpg', type: 'report', title: 'Report generated', detail: 'Monthly sales report', time: '25m ago' }
                ]
            },
            inventory: {
                products: this.generateProductInventory(),
                categories: ['Electronics', 'Clothing', 'Home & Garden', 'Sports', 'Books', 'Automotive'],
                suppliers: ['TechCorp', 'FashionPlus', 'HomeEssentials', 'SportZone', 'BookWorld', 'AutoParts Pro']
            },
            finance: {
                accounts: [
                    { id: 1, name: 'Operating Account', balance: 284700, type: 'checking' },
                    { id: 2, name: 'Savings Account', balance: 450000, type: 'savings' },
                    { id: 3, name: 'Investment Portfolio', balance: 1250000, type: 'investment' }
                ],
                transactions: this.generateTransactions()
            },
            hr: {
                employees: this.generateEmployees()
            }
        };
    }

    generateRevenueData() {
        const data = [];
        const baseRevenue = 25000;
        const days = 30;
        
        for (let i = 0; i < days; i++) {
            const date = new Date();
            date.setDate(date.getDate() - (days - i));
            const variation = Math.random() * 10000 - 5000;
            const revenue = baseRevenue + variation + (i * 500);
            data.push({
                date: date.toISOString().split('T')[0],
                revenue: Math.max(revenue, 10000),
                orders: Math.floor(Math.random() * 50) + 20
            });
        }
        return data;
    }

    generateSalesData() {
        const regions = ['North America', 'Europe', 'Asia Pacific', 'Latin America', 'Middle East'];
        const data = [];
        
        regions.forEach(region => {
            for (let month = 0; month < 12; month++) {
                data.push({
                    region,
                    month: month + 1,
                    sales: Math.floor(Math.random() * 500000) + 100000,
                    units: Math.floor(Math.random() * 10000) + 2000
                });
            }
        });
        return data;
    }

    generateProductData() {
        const products = [
            'Premium Laptop Pro', 'Wireless Headphones', 'Smart Watch Ultra', 
            'Office Chair Ergonomic', 'Standing Desk', 'Wireless Mouse',
            'USB-C Hub', 'Webcam HD', 'Mechanical Keyboard', 'Monitor 4K'
        ];
        
        return products.map((product, index) => ({
            name: product,
            sales: Math.floor(Math.random() * 1000) + 200,
            revenue: Math.floor(Math.random() * 100000) + 20000,
            growth: (Math.random() * 40) - 10
        }));
    }

    generateProductInventory() {
        const products = [
            'Premium Laptop Pro', 'Wireless Headphones', 'Smart Watch Ultra', 
            'Office Chair Ergonomic', 'Standing Desk', 'Wireless Mouse',
            'USB-C Hub', 'Webcam HD', 'Mechanical Keyboard', 'Monitor 4K',
            'Desk Lamp LED', 'Phone Charger', 'Cable Organizer', 'Laptop Stand', 'Screen Cleaner'
        ];
        
        return products.map((product, index) => ({
            id: `SKU-${1000 + index}`,
            name: product,
            category: ['Electronics', 'Accessories', 'Furniture'][Math.floor(Math.random() * 3)],
            stock: Math.floor(Math.random() * 500) + 50,
            price: Math.floor(Math.random() * 500) + 25,
            status: Math.random() > 0.7 ? 'low' : Math.random() > 0.4 ? 'medium' : 'good',
            image: `https://picsum.photos/seed/${index}/200/200.jpg`
        }));
    }

    generateTransactions() {
        const types = ['income', 'expense'];
        const categories = ['Sales', 'Operations', 'Marketing', 'HR', 'IT', 'Utilities'];
        const transactions = [];
        
        for (let i = 0; i < 50; i++) {
            const date = new Date();
            date.setDate(date.getDate() - Math.floor(Math.random() * 90));
            transactions.push({
                id: `TXN-${10000 + i}`,
                date: date.toISOString().split('T')[0],
                type: types[Math.floor(Math.random() * 2)],
                category: categories[Math.floor(Math.random() * categories.length)],
                amount: Math.floor(Math.random() * 10000) + 100,
                description: `Transaction ${i + 1}`
            });
        }
        return transactions.sort((a, b) => new Date(b.date) - new Date(a.date));
    }

    generateEmployees() {
        const names = [
            'Sarah Johnson', 'Michael Chen', 'Emily Rodriguez', 'David Kim', 'Lisa Thompson',
            'James Wilson', 'Maria Garcia', 'Robert Lee', 'Jennifer Brown', 'Christopher Davis'
        ];
        const departments = ['Sales', 'Marketing', 'IT', 'HR', 'Finance', 'Operations'];
        const positions = ['Manager', 'Senior Specialist', 'Specialist', 'Coordinator', 'Director'];
        
        return names.map((name, index) => ({
            id: `EMP-${1000 + index}`,
            name,
            department: departments[Math.floor(Math.random() * departments.length)],
            position: positions[Math.floor(Math.random() * positions.length)],
            email: name.toLowerCase().replace(' ', '.') + '@company.com',
            avatar: `resources/user-avatars/avatar-${(index % 6) + 1}.jpg`,
            salary: Math.floor(Math.random() * 80000) + 40000,
            joinDate: new Date(2020 + Math.floor(Math.random() * 4), Math.floor(Math.random() * 12), 1).toISOString().split('T')[0]
        }));
    }

    initParticleBackground() {
        const canvas = document.getElementById('particleCanvas');
        if (!canvas) return;

        // Create canvas element for particles
        const particleCanvas = document.createElement('canvas');
        particleCanvas.width = window.innerWidth;
        particleCanvas.height = window.innerHeight;
        canvas.appendChild(particleCanvas);

        const ctx = particleCanvas.getContext('2d');
        const particles = [];
        const particleCount = 50;

        // Create particles
        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * particleCanvas.width,
                y: Math.random() * particleCanvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                size: Math.random() * 2 + 1,
                opacity: Math.random() * 0.5 + 0.1
            });
        }

        function animateParticles() {
            ctx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
            
            particles.forEach(particle => {
                particle.x += particle.vx;
                particle.y += particle.vy;
                
                if (particle.x < 0 || particle.x > particleCanvas.width) particle.vx *= -1;
                if (particle.y < 0 || particle.y > particleCanvas.height) particle.vy *= -1;
                
                ctx.beginPath();
                ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(56, 178, 172, ${particle.opacity})`;
                ctx.fill();
            });
            
            requestAnimationFrame(animateParticles);
        }
        
        animateParticles();

        // Resize handler
        window.addEventListener('resize', () => {
            particleCanvas.width = window.innerWidth;
            particleCanvas.height = window.innerHeight;
        });
    }

    initTextAnimations() {
        // Initialize Splitting.js for text animations
        if (typeof Splitting !== 'undefined') {
            Splitting();
        }

        // Animate hero title
        const heroTitle = document.querySelector('.hero-title');
        if (heroTitle && typeof anime !== 'undefined') {
            anime({
                targets: heroTitle.querySelectorAll('.char'),
                translateY: [100, 0],
                opacity: [0, 1],
                easing: 'easeOutExpo',
                duration: 1400,
                delay: (el, i) => 100 + 30 * i
            });
        }
    }

    initTypedText() {
        if (typeof Typed !== 'undefined') {
            const typedElement = document.getElementById('typedText');
            if (typedElement) {
                new Typed('#typedText', {
                    strings: [
                        'data-driven decisions',
                        'business growth',
                        'operational efficiency',
                        'strategic planning',
                        'performance optimization'
                    ],
                    typeSpeed: 50,
                    backSpeed: 30,
                    backDelay: 2000,
                    loop: true
                });
            }
        }
    }

    initCounters() {
        const counters = document.querySelectorAll('.counter');
        
        const animateCounter = (counter) => {
            const target = parseFloat(counter.getAttribute('data-target'));
            const duration = 2000;
            const increment = target / (duration / 16);
            let current = 0;
            
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    if (target > 1000) {
                        counter.textContent = '$' + Math.floor(current).toLocaleString();
                    } else if (target > 100) {
                        counter.textContent = Math.floor(current);
                    } else {
                        counter.textContent = current.toFixed(1) + '%';
                    }
                    requestAnimationFrame(updateCounter);
                } else {
                    if (target > 1000) {
                        counter.textContent = '$' + target.toLocaleString();
                    } else if (target > 100) {
                        counter.textContent = target;
                    } else {
                        counter.textContent = target + '%';
                    }
                }
            };
            
            updateCounter();
        };

        // Intersection Observer for counters
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        });

        counters.forEach(counter => {
            counterObserver.observe(counter);
        });
    }

    initCharts() {
        this.initRevenueChart();
        this.initSalesHeatmap();
        this.initProductChart();
    }

    initRevenueChart() {
        const chartElement = document.getElementById('revenueChart');
        if (!chartElement) return;

        const chart = echarts.init(chartElement);
        const data = this.data.dashboard.revenueData;
        
        const option = {
            tooltip: {
                trigger: 'axis',
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                borderColor: '#38B2AC',
                borderWidth: 1,
                textStyle: { color: '#2D3748' }
            },
            grid: {
                left: '3%',
                right: '4%',
                bottom: '3%',
                containLabel: true
            },
            xAxis: {
                type: 'category',
                data: data.map(d => d.date),
                axisLine: { lineStyle: { color: '#E2E8F0' } },
                axisLabel: { color: '#4A5568' }
            },
            yAxis: {
                type: 'value',
                axisLine: { lineStyle: { color: '#E2E8F0' } },
                axisLabel: { 
                    color: '#4A5568',
                    formatter: '${value}'
                },
                splitLine: { lineStyle: { color: '#F7FAFC' } }
            },
            series: [{
                name: 'Revenue',
                type: 'line',
                smooth: true,
                data: data.map(d => d.revenue),
                lineStyle: { color: '#38B2AC', width: 3 },
                itemStyle: { color: '#38B2AC' },
                areaStyle: {
                    color: {
                        type: 'linear',
                        x: 0, y: 0, x2: 0, y2: 1,
                        colorStops: [
                            { offset: 0, color: 'rgba(56, 178, 172, 0.3)' },
                            { offset: 1, color: 'rgba(56, 178, 172, 0.05)' }
                        ]
                    }
                }
            }]
        };

        chart.setOption(option);
        this.charts.revenue = chart;
        
        // Resize handler
        window.addEventListener('resize', () => chart.resize());
    }

    initSalesHeatmap() {
        const chartElement = document.getElementById('salesHeatmap');
        if (!chartElement) return;

        const chart = echarts.init(chartElement);
        const data = this.data.dashboard.salesData;
        
        const regions = [...new Set(data.map(d => d.region))];
        const months = Array.from({length: 12}, (_, i) => i + 1);
        
        const heatmapData = data.map(d => [
            regions.indexOf(d.region),
            d.month - 1,
            d.sales
        ]);

        const option = {
            tooltip: {
                position: 'top',
                formatter: function(params) {
                    return `${regions[params.data[0]]}<br/>Month ${params.data[1] + 1}: $${params.data[2].toLocaleString()}`;
                }
            },
            grid: {
                height: '50%',
                top: '10%'
            },
            xAxis: {
                type: 'category',
                data: months,
                splitArea: { show: true },
                axisLabel: { color: '#4A5568' }
            },
            yAxis: {
                type: 'category',
                data: regions,
                splitArea: { show: true },
                axisLabel: { color: '#4A5568' }
            },
            visualMap: {
                min: 0,
                max: 600000,
                calculable: true,
                orient: 'horizontal',
                left: 'center',
                bottom: '15%',
                inRange: {
                    color: ['#F7FAFC', '#38B2AC']
                },
                textStyle: { color: '#4A5568' }
            },
            series: [{
                name: 'Sales',
                type: 'heatmap',
                data: heatmapData,
                label: {
                    show: true,
                    formatter: '${c}'
                },
                emphasis: {
                    itemStyle: {
                        shadowBlur: 10,
                        shadowColor: 'rgba(0, 0, 0, 0.5)'
                    }
                }
            }]
        };

        chart.setOption(option);
        this.charts.salesHeatmap = chart;
        
        window.addEventListener('resize', () => chart.resize());
    }

    initProductChart() {
        const chartElement = document.getElementById('productChart');
        if (!chartElement) return;

        const chart = echarts.init(chartElement);
        const data = this.data.dashboard.productData;
        
        const option = {
            tooltip: {
                trigger: 'axis',
                axisPointer: { type: 'shadow' }
            },
            grid: {
                left: '3%',
                right: '4%',
                bottom: '3%',
                containLabel: true
            },
            xAxis: {
                type: 'value',
                axisLabel: { color: '#4A5568' },
                splitLine: { lineStyle: { color: '#F7FAFC' } }
            },
            yAxis: {
                type: 'category',
                data: data.map(d => d.name),
                axisLabel: { 
                    color: '#4A5568',
                    interval: 0,
                    rotate: 0
                }
            },
            series: [{
                name: 'Sales',
                type: 'bar',
                data: data.map(d => ({
                    value: d.sales,
                    itemStyle: {
                        color: d.growth > 0 ? '#38B2AC' : '#E53E3E'
                    }
                })),
                barWidth: '60%'
            }]
        };

        chart.setOption(option);
        this.charts.product = chart;
        
        window.addEventListener('resize', () => chart.resize());
    }

    initInteractions() {
        // Navigation tree interactions
        document.querySelectorAll('.nav-tree-item').forEach(item => {
            item.addEventListener('click', () => {
                // Remove active class from all items
                document.querySelectorAll('.nav-tree-item').forEach(i => {
                    i.classList.remove('bg-teal-50', 'border-l-4', 'border-teal-500');
                    i.classList.add('hover:bg-gray-50');
                });
                
                // Add active class to clicked item
                item.classList.add('bg-teal-50', 'border-l-4', 'border-teal-500');
                item.classList.remove('hover:bg-gray-50');
                
                // Animate the selection
                if (typeof anime !== 'undefined') {
                    anime({
                        targets: item,
                        scale: [0.98, 1],
                        duration: 200,
                        easing: 'easeOutQuad'
                    });
                }
            });
        });

        // Quick action buttons
        document.querySelectorAll('button[class*="bg-teal-50"], button[class*="bg-amber-50"], button[class*="bg-blue-50"], button[class*="bg-green-50"]').forEach(button => {
            button.addEventListener('click', () => {
                // Create ripple effect
                const ripple = document.createElement('div');
                ripple.className = 'absolute inset-0 bg-white/30 rounded-lg opacity-0';
                button.style.position = 'relative';
                button.style.overflow = 'hidden';
                button.appendChild(ripple);
                
                if (typeof anime !== 'undefined') {
                    anime({
                        targets: ripple,
                        scale: [0, 2],
                        opacity: [0.5, 0],
                        duration: 600,
                        easing: 'easeOutQuad',
                        complete: () => ripple.remove()
                    });
                }
                
                // Show notification
                this.showNotification('Feature coming soon!', 'info');
            });
        });

        // Activity item hover effects
        document.querySelectorAll('.activity-item').forEach(item => {
            item.addEventListener('mouseenter', () => {
                if (typeof anime !== 'undefined') {
                    anime({
                        targets: item,
                        translateX: 8,
                        duration: 300,
                        easing: 'easeOutQuad'
                    });
                }
            });
            
            item.addEventListener('mouseleave', () => {
                if (typeof anime !== 'undefined') {
                    anime({
                        targets: item,
                        translateX: 0,
                        duration: 300,
                        easing: 'easeOutQuad'
                    });
                }
            });
        });
    }

    initScrollAnimations() {
        if (typeof anime === 'undefined') return;

        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    
                    anime({
                        targets: element,
                        opacity: [0, 1],
                        translateY: [20, 0],
                        duration: 800,
                        easing: 'easeOutQuad',
                        delay: anime.stagger(100)
                    });
                    
                    observer.unobserve(element);
                }
            });
        }, observerOptions);

        // Observe cards and charts
        document.querySelectorAll('.kpi-card, .chart-container, .activity-item').forEach(el => {
            el.style.opacity = '0';
            observer.observe(el);
        });
    }

    initNavigation() {
        // Mobile menu toggle
        const mobileMenuButton = document.querySelector('[data-mobile-menu]');
        const mobileMenu = document.querySelector('[data-mobile-menu-content]');
        
        if (mobileMenuButton && mobileMenu) {
            mobileMenuButton.addEventListener('click', () => {
                mobileMenu.classList.toggle('hidden');
            });
        }

        // Navigation active state
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        document.querySelectorAll('.nav-item').forEach(item => {
            const href = item.getAttribute('href');
            if (href === currentPage) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `fixed top-20 right-6 z-50 p-4 rounded-lg shadow-lg max-w-sm transform translate-x-full transition-transform duration-300`;
        
        const colors = {
            info: 'bg-blue-500 text-white',
            success: 'bg-green-500 text-white',
            warning: 'bg-amber-500 text-white',
            error: 'bg-red-500 text-white'
        };
        
        notification.className += ` ${colors[type] || colors.info}`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Slide in
        setTimeout(() => {
            notification.classList.remove('translate-x-full');
        }, 100);
        
        // Slide out and remove
        setTimeout(() => {
            notification.classList.add('translate-x-full');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    // Utility methods for other pages
    formatCurrency(amount) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(amount);
    }

    formatDate(date) {
        return new Intl.DateTimeFormat('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        }).format(new Date(date));
    }

    generateId(prefix = 'ID') {
        return `${prefix}-${Math.random().toString(36).substr(2, 9)}`;
    }
}

// Initialize ERP System when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.erpSystem = new ERPSystem();
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ERPSystem;
}