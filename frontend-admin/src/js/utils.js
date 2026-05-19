// Utilities - 工具函数库
export const $ = (selector) => document.querySelector(selector);
export const $$ = (selector) => document.querySelectorAll(selector);

// 固定头像URL - 统一在这里定义
export const DEFAULT_AVATAR = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTUwIiBoZWlnaHQ9IjE1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTUwIiBoZWlnaHQ9IjE1MCIgZmlsbD0iIzRBOEFFMiIgcng9Ijc1Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1lcmlmIiBmb250LXNpemU9IjYwIiBmb250LXdlaWdodD0iYm9sZCIgZmlsbD0iI0UzRjJGRCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZG9taW5hbnQtYmFzZWxpbmU9ImNlbnRyYWwiPlU8L3RleHQ+PC9zdmc+';

// 默认技能图片URL
export const DEFAULT_SKILL_IMAGE = 'https://images.unsplash.com/photo-1558655146-364adaf1fcc9?w=600&h=400&fit=crop';

// 默认达人故事图片 - 使用本地图片
export const DEFAULT_STORY_IMAGE = 'images/stories/story-3-teamwork.svg';

// 初始化图片错误处理
export function initImageErrorHandling() {
    document.addEventListener('error', (e) => {
        if (e.target.tagName === 'IMG') {
            const img = e.target;
            // 如果是头像，使用默认头像
            if (img.src.includes('avatar') || img.alt.includes('author') || img.style.borderRadius === '50%') {
                img.src = DEFAULT_AVATAR;
            } else if (img.classList.contains('detail-image') || img.src.includes('skill')) {
                // 如果是技能图片，使用默认技能图片
                img.src = DEFAULT_SKILL_IMAGE;
            } else if (img.classList.contains('story-image') || img.src.includes('story')) {
                // 如果是达人故事图片，使用默认故事图片
                img.src = DEFAULT_STORY_IMAGE;
            }
        }
    }, true);
}

// Toast Notification - 完整的交互反馈
export function showToast(message, type = 'success') {
    let container = $('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    const icons = {
        success: '✓',
        error: '✕',
        warning: '⚠',
        info: 'ℹ'
    };

    toast.innerHTML = `
        <span class="icon icon-md" style="font-size: 20px;">${icons[type] || icons.success}</span>
        <span style="flex: 1;">${message}</span>
    `;

    container.appendChild(toast);

    // Auto remove after 3 seconds
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Simple Router/Nav Active State
export function setActiveNav() {
    const path = window.location.pathname;
    const currentPage = path.split('/').pop() || 'index.html';
    const links = $$('.nav-main-links a, .nav-links a');

    links.forEach(link => {
        const href = link.getAttribute('href');
        // 移除查询参数和hash
        const cleanHref = href.split('?')[0].split('#')[0];
        const cleanCurrentPage = currentPage.split('?')[0].split('#')[0];

        // 匹配逻辑：精确匹配或首页匹配
        const isActive = cleanHref === cleanCurrentPage ||
            (cleanCurrentPage === '' && cleanHref === 'index.html') ||
            (cleanCurrentPage === 'index.html' && cleanHref === 'index.html');

        if (isActive) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// User Session Mock
export function checkAuth() {
    const user = localStorage.getItem('sb_user');
    if (user) {
        try {
            return JSON.parse(user);
        } catch (e) {
            return null;
        }
    }
    return null;
}

export function login(username, email) {
    const user = {
        name: username,
        email: email,
        avatar: DEFAULT_AVATAR,
        role: 'user'
    };
    localStorage.setItem('sb_user', JSON.stringify(user));
    return user;
}

export function logout() {
    localStorage.removeItem('sb_user');
    window.location.href = 'login.html';
}

// Form Validation
export function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

export function validateForm(form) {
    const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
    let isValid = true;

    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.classList.add('error');
        } else {
            input.classList.remove('error');
        }

        if (input.type === 'email' && input.value && !validateEmail(input.value)) {
            isValid = false;
            input.classList.add('error');
        }
    });

    return isValid;
}

// Debounce function
export function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}
