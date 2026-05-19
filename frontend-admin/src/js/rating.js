// Rating System - 用户评价系统
import { $, showToast, checkAuth } from './utils.js';

// 获取技能评价
export function getSkillRatings(skillId) {
    try {
        const ratings = JSON.parse(localStorage.getItem(`sb_ratings_${skillId}`) || '[]');
        return ratings;
    } catch (error) {
        console.error('读取评价数据失败:', error);
        return [];
    }
}

// 保存评价
export function saveRating(skillId, ratingData) {
    try {
        const ratings = getSkillRatings(skillId);
        const newRating = {
            id: Date.now(),
            skillId: skillId,
            userId: checkAuth()?.name || '匿名用户',
            userAvatar: checkAuth()?.avatar || '',
            rating: ratingData.rating,
            comment: ratingData.comment,
            date: new Date().toISOString(),
            exchangeCompleted: ratingData.exchangeCompleted || false
        };
        ratings.push(newRating);
        localStorage.setItem(`sb_ratings_${skillId}`, JSON.stringify(ratings));
        return newRating;
    } catch (error) {
        console.error('保存评价失败:', error);
        return null;
    }
}

// 计算平均评分
export function calculateAverageRating(skillId) {
    const ratings = getSkillRatings(skillId);
    if (ratings.length === 0) return 0;
    const sum = ratings.reduce((acc, r) => acc + r.rating, 0);
    return (sum / ratings.length).toFixed(1);
}

// 更新侧边栏技能统计信息（平均评分 + 已完成交换次数）
export function updateSkillStats(skillId) {
    const avgRatingEl = document.getElementById('avgRating');
    const exchangeCountEl = document.getElementById('exchangeCount');

    if (avgRatingEl) {
        const avgRating = calculateAverageRating(skillId);
        avgRatingEl.textContent = avgRating > 0 ? `${avgRating}分` : '-';
    }

    if (exchangeCountEl) {
        const ratings = getSkillRatings(skillId);
        const completedCount = ratings.filter(r => r.exchangeCompleted).length;
        exchangeCountEl.textContent = `${completedCount}次`;
    }
}

// 渲染评价列表
export function renderRatings(skillId, container) {
    const ratings = getSkillRatings(skillId);
    const avgRating = calculateAverageRating(skillId);

    if (!container) return;

    container.innerHTML = `
        <div class="ratings-header">
            <div class="ratings-summary">
                <div class="rating-score">
                    <span class="rating-value">${avgRating}</span>
                    <div class="rating-stars">
                        ${renderStars(parseFloat(avgRating))}
                    </div>
                </div>
                <div class="rating-count">共 ${ratings.length} 条评价</div>
            </div>
        </div>
        <div class="ratings-list">
            ${ratings.length > 0
                ? ratings.map(rating => renderRatingItem(rating)).join('')
                : '<div class="no-ratings">暂无评价，成为第一个评价者吧！</div>'
            }
        </div>
    `;
}

// 渲染单个评价项
function renderRatingItem(rating) {
    const date = new Date(rating.date).toLocaleDateString('zh-CN');
    return `
        <div class="rating-item">
            <div class="rating-item-header">
                <div class="rating-user">
                    <img src="${rating.userAvatar || 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTUwIiBoZWlnaHQ9IjE1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTUwIiBoZWlnaHQ9IjE1MCIgZmlsbD0iIzRBOEFFMiIgcng9Ijc1Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1lcmlmIiBmb250LXNpemU9IjYwIiBmb250LXdlaWdodD0iYm9sZCIgZmlsbD0iI0UzRjJGRCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZG9taW5hbnQtYmFzZWxpbmU9ImNlbnRyYWwiPlU8L3RleHQ+PC9zdmc+'}"
                         alt="${rating.userId}"
                         class="rating-avatar"
                         onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTUwIiBoZWlnaHQ9IjE1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTUwIiBoZWlnaHQ9IjE1MCIgZmlsbD0iIzRBOEFFMiIgcng9Ijc1Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1lcmlmIiBmb250LXNpemU9IjYwIiBmb250LXdlaWdodD0iYm9sZCIgZmlsbD0iI0UzRjJGRCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZG9taW5hbnQtYmFzZWxpbmU9ImNlbnRyYWwiPlU8L3RleHQ+PC9zdmc+'">
                    <div>
                        <div class="rating-username">${rating.userId}</div>
                        <div class="rating-date">${date}</div>
                    </div>
                </div>
                <div class="rating-stars-small">
                    ${renderStars(rating.rating)}
                </div>
            </div>
            <div class="rating-comment">${rating.comment}</div>
            ${rating.exchangeCompleted ? '<div class="rating-badge">✓ 已完成交换</div>' : ''}
        </div>
    `;
}

// 渲染星级
function renderStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    let stars = '';
    for (let i = 0; i < fullStars; i++) {
        stars += '<span class="star star-full">⭐</span>';
    }
    if (hasHalfStar) {
        stars += '<span class="star star-half">⭐</span>';
    }
    for (let i = 0; i < emptyStars; i++) {
        stars += '<span class="star star-empty">☆</span>';
    }
    return stars;
}

// 初始化评价表单
export function initRatingForm(skillId, container) {
    if (!container) return;

    const user = checkAuth();
    if (!user) {
        container.innerHTML = '<div class="rating-login-prompt">请先登录后评价</div>';
        return;
    }

    container.innerHTML = `
        <h3 class="rating-form-title">评价这次技能交换</h3>
        <form class="rating-form" id="ratingForm">
            <div class="form-group">
                <label class="form-label">完成交换了吗？</label>
                <label class="checkbox-label">
                    <input type="checkbox" id="exchangeCompleted" name="exchangeCompleted">
                    <span>已完成技能交换</span>
                </label>
            </div>
            <div class="form-group">
                <label class="form-label required">评分</label>
                <div class="rating-input">
                    ${[5, 4, 3, 2, 1].map(num => `
                        <input type="radio" id="rating${num}" name="rating" value="${num}" required>
                        <label for="rating${num}" class="star-label">⭐</label>
                    `).join('')}
                </div>
            </div>
            <div class="form-group">
                <label class="form-label required">评价内容</label>
                <textarea class="form-textarea" id="ratingComment" name="comment" required
                          placeholder="分享你的交换体验，帮助其他用户做出更好的选择..."></textarea>
            </div>
            <button type="submit" class="btn btn-primary">提交评价</button>
        </form>
    `;

    const form = container.querySelector('#ratingForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            handleRatingSubmit(skillId, form);
        });

        // 星级选择交互
        const starLabels = container.querySelectorAll('.star-label');
        starLabels.forEach((label, index) => {
            label.addEventListener('click', () => {
                const rating = 5 - index;
                const radio = container.querySelector(`#rating${rating}`);
                if (radio) radio.checked = true;
                updateStarDisplay(starLabels, rating);
            });
        });
    }
}

// 更新星级显示
function updateStarDisplay(labels, rating) {
    labels.forEach((label, index) => {
        const starRating = 5 - index;
        if (starRating <= rating) {
            label.style.opacity = '1';
            label.style.transform = 'scale(1.1)';
        } else {
            label.style.opacity = '0.3';
            label.style.transform = 'scale(1)';
        }
    });
}

// 处理评价提交
function handleRatingSubmit(skillId, form) {
    const formData = new FormData(form);
    const ratingData = {
        rating: parseInt(formData.get('rating')),
        comment: formData.get('comment'),
        exchangeCompleted: formData.get('exchangeCompleted') === 'on'
    };

    if (!ratingData.rating || !ratingData.comment) {
        showToast('请填写完整的评价信息', 'error');
        return;
    }

    const saved = saveRating(skillId, ratingData);
    if (saved) {
        showToast('评价提交成功！', 'success');
        form.reset();
        // 重新渲染评价列表
        const ratingsContainer = document.querySelector('.ratings-container');
        if (ratingsContainer) {
            renderRatings(skillId, ratingsContainer);
        }
        // 同步更新侧边栏统计信息
        updateSkillStats(skillId);
    } else {
        showToast('评价提交失败，请重试', 'error');
    }
}
