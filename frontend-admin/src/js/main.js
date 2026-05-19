// Main JavaScript - 全局初始化和通用逻辑
import { setActiveNav, checkAuth, logout, $, initImageErrorHandling } from './utils.js';
import { renderFooter } from './footer.js';
import { initCustomSelects } from './custom-select.js';

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initUser();
    initNavbarScroll();
    initFooter();
    initCustomSelects();
    initImageErrorHandling();
    initScrollAnimations();
    initPageLoadAnimations();
});

// Navigation initialization
function initNavigation() {
    setActiveNav();
}

// User session initialization
function initUser() {
    const user = checkAuth();
    const navActions = $('.nav-actions');

    if (!navActions) return;

    if (user) {
        // Remove login/register links
        const loginLink = navActions.querySelector('a[href*="login.html"]');
        const registerLink = navActions.querySelector('a[href*="register.html"], a[href*="#register"]');

        if (loginLink) loginLink.parentElement.remove();
        if (registerLink) registerLink.parentElement.remove();

        // Check if user avatar already exists
        if (!navActions.querySelector('.user-avatar-link')) {
            // Add user avatar (no name)
            const userLi = document.createElement('li');
            userLi.innerHTML = `
                <a href="dashboard.html" class="user-avatar-link">
                    <img src="${user.avatar || 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTUwIiBoZWlnaHQ9IjE1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTUwIiBoZWlnaHQ9IjE1MCIgZmlsbD0iIzRBOEFFMiIgcng9Ijc1Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1lcmlmIiBmb250LXNpemU9IjYwIiBmb250LXdlaWdodD0iYm9sZCIgZmlsbD0iI0UzRjJGRCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZG9taW5hbnQtYmFzZWxpbmU9ImNlbnRyYWwiPlU8L3RleHQ+PC9zdmc+'}"
                         alt="${user.name}"
                         style="width:36px; height:36px; border-radius:50%; object-fit:cover; border: 2px solid var(--primary-light);"
                         onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTUwIiBoZWlnaHQ9IjE1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTUwIiBoZWlnaHQ9IjE1MCIgZmlsbD0iIzRBOEFFMiIgcng9Ijc1Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1lcmlmIiBmb250LXNpemU9IjYwIiBmb250LXdlaWdodD0iYm9sZCIgZmlsbD0iI0UzRjJGRCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZG9taW5hbnQtYmFzZWxpbmU9ImNlbnRyYWwiPlU8L3RleHQ+PC9zdmc+'">
                </a>
            `;
            navActions.appendChild(userLi);
        }

        // Check if logout button already exists
        if (!navActions.querySelector('#logoutBtn')) {
            // Add logout button with optimized style
            const logoutLi = document.createElement('li');
            logoutLi.innerHTML = `
                <button class="btn-logout" id="logoutBtn" title="退出登录">
                    <span class="logout-icon">🚪</span>
                    <span class="logout-text">退出</span>
                </button>
            `;
            navActions.appendChild(logoutLi);

            const logoutBtn = document.getElementById('logoutBtn');
            if (logoutBtn) {
                logoutBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    logout();
                });
            }
        }
    }
}

// Navbar scroll effect - 交互反馈
function initNavbarScroll() {
    const navbar = $('.navbar');
    if (!navbar) return;

    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;

        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Footer initialization
function initFooter() {
    renderFooter();
}

// Scroll animations - 滚动动画
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.fade-in-on-scroll');

    if (animatedElements.length === 0) return;

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // 可选：只触发一次后停止观察
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => observer.observe(el));
}

// Page load animations - 页面加载动画
function initPageLoadAnimations() {
    // 为卡片添加延迟动画
    const cards = document.querySelectorAll('.card, .stat-card, .chart-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = `opacity ${0.3 + index * 0.1}s ease-out, transform ${0.3 + index * 0.1}s ease-out`;

        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100 + index * 50);
    });

    // 为标题添加动画
    const titles = document.querySelectorAll('h1, h2, .section-header');
    titles.forEach((title, index) => {
        title.style.opacity = '0';
        title.style.transform = 'translateY(-20px)';
        title.style.transition = `opacity 0.5s ease-out, transform 0.5s ease-out`;

        setTimeout(() => {
            title.style.opacity = '1';
            title.style.transform = 'translateY(0)';
        }, 50 + index * 100);
    });
}
