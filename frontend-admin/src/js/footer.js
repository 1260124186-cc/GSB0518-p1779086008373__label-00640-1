// Footer Component - 统一的页脚组件
export function renderFooter() {
    const footer = document.querySelector('footer');
    if (!footer) return;

    footer.innerHTML = `
        <div class="container">
            <div class="footer-content">
                <!-- 品牌信息 -->
                <div class="footer-section">
                    <h3 class="footer-title">
                        <span style="color:var(--accent-color)">⚡</span> Skill Bank
                    </h3>
                    <p class="footer-desc">
                        连接城市中的每一种才华，让分享创造价值。专业的技能交换平台，让学习更简单，让社交更有意义。
                    </p>
                </div>

                <!-- 导航链接 - 对应header的四个菜单 -->
                <div class="footer-section">
                    <h4 class="footer-heading">导航</h4>
                    <ul class="footer-links">
                        <li><a href="index.html">首页</a></li>
                        <li><a href="skills.html">技能广场</a></li>
                        <li><a href="stories.html">达人故事</a></li>
                        <li><a href="about.html">关于我们</a></li>
                    </ul>
                </div>

                <!-- 联系方式 -->
                <div class="footer-section">
                    <h4 class="footer-heading">联系我们</h4>
                    <ul class="footer-contact">
                        <li>
                            <span class="contact-icon">📧</span>
                            <span>contact@skillbank.com</span>
                        </li>
                        <li>
                            <span class="contact-icon">📞</span>
                            <span>400-888-8888</span>
                        </li>
                        <li>
                            <span class="contact-icon">📍</span>
                            <span>北京市朝阳区科技园区</span>
                        </li>
                        <li>
                            <span class="contact-icon">🕐</span>
                            <span>周一至周五 9:00-18:00</span>
                        </li>
                    </ul>
                </div>
            </div>

            <!-- 版权信息 -->
            <div class="footer-bottom">
                <div class="footer-copyright">
                    <p>&copy; 2026 Skill Bank. All rights reserved.</p>
                </div>
                <div class="footer-stats">
                    <span>已注册用户: <strong>10,000+</strong></span>
                    <span>成功交换: <strong>500+</strong></span>
                    <span>满意度: <strong>99%</strong></span>
                </div>
            </div>
        </div>
    `;
}
