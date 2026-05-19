// Custom Select Component - 自定义下拉框组件（参考Element Plus样式）
export class CustomSelect {
    constructor(selectElement) {
        this.selectElement = selectElement;
        this.options = Array.from(selectElement.options);
        this.selectedIndex = selectElement.selectedIndex;
        this.isOpen = false;
        this.init();
    }

    init() {
        // 隐藏原生select但保持可访问性
        this.selectElement.style.position = 'absolute';
        this.selectElement.style.opacity = '0';
        this.selectElement.style.pointerEvents = 'none';
        this.selectElement.style.width = '0';
        this.selectElement.style.height = '0';

        // 创建自定义select容器
        this.container = document.createElement('div');
        this.container.className = 'custom-select-wrapper';

        // 创建显示区域
        this.display = document.createElement('div');
        this.display.className = 'custom-select-display';
        this.display.innerHTML = `
            <span class="custom-select-text">${this.getSelectedText()}</span>
            <span class="custom-select-arrow">▼</span>
        `;

        // 创建下拉选项列表
        this.dropdown = document.createElement('div');
        this.dropdown.className = 'custom-select-dropdown';

        this.options.forEach((option, index) => {
            const item = document.createElement('div');
            item.className = 'custom-select-option';
            if (index === this.selectedIndex) {
                item.classList.add('selected');
            }
            item.textContent = option.text || option.value;
            item.dataset.value = option.value;
            item.dataset.index = index;

            item.addEventListener('click', () => {
                this.selectOption(index);
            });

            this.dropdown.appendChild(item);
        });

        // 组装结构
        this.container.appendChild(this.display);
        this.container.appendChild(this.dropdown);

        // 插入到select元素后面
        this.selectElement.parentNode.insertBefore(this.container, this.selectElement.nextSibling);

        // 绑定事件
        this.bindEvents();
    }

    bindEvents() {
        // 点击显示区域切换下拉
        this.display.addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggle();
        });

        // 点击外部关闭下拉
        document.addEventListener('click', (e) => {
            if (!this.container.contains(e.target)) {
                this.close();
            }
        });

        // 键盘支持
        this.display.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.toggle();
            } else if (e.key === 'Escape') {
                this.close();
            }
        });

        // 监听原生select变化（如果通过代码改变）
        this.selectElement.addEventListener('change', () => {
            this.updateDisplay();
        });
    }

    toggle() {
        this.isOpen ? this.close() : this.open();
    }

    open() {
        if (this.isOpen) return;

        this.isOpen = true;
        this.container.classList.add('open');
        this.display.querySelector('.custom-select-arrow').textContent = '▲';

        // 滚动到选中项
        const selectedOption = this.dropdown.querySelector('.selected');
        if (selectedOption) {
            selectedOption.scrollIntoView({ block: 'nearest' });
        }
    }

    close() {
        if (!this.isOpen) return;

        this.isOpen = false;
        this.container.classList.remove('open');
        this.display.querySelector('.custom-select-arrow').textContent = '▼';
    }

    selectOption(index) {
        // 更新选中状态
        this.dropdown.querySelectorAll('.custom-select-option').forEach((item, i) => {
            if (i === index) {
                item.classList.add('selected');
            } else {
                item.classList.remove('selected');
            }
        });

        // 更新原生select
        this.selectElement.selectedIndex = index;

        // 触发change事件
        const event = new Event('change', { bubbles: true });
        this.selectElement.dispatchEvent(event);

        // 更新显示
        this.updateDisplay();

        // 关闭下拉
        this.close();
    }

    getSelectedText() {
        const selectedOption = this.options[this.selectedIndex];
        if (!selectedOption) return '';

        // 如果是placeholder选项
        if (selectedOption.value === '' && selectedOption.text) {
            return selectedOption.text;
        }

        return selectedOption.text || selectedOption.value;
    }

    updateDisplay() {
        this.selectedIndex = this.selectElement.selectedIndex;
        const text = this.getSelectedText();
        this.display.querySelector('.custom-select-text').textContent = text;

        // 更新下拉列表中的选中状态
        this.dropdown.querySelectorAll('.custom-select-option').forEach((item, index) => {
            if (index === this.selectedIndex) {
                item.classList.add('selected');
            } else {
                item.classList.remove('selected');
            }
        });
    }
}

// 初始化所有select元素
export function initCustomSelects() {
    document.querySelectorAll('select.form-select, select.custom-select').forEach(select => {
        // 跳过已经初始化的
        if (select.dataset.customSelect === 'true') return;

        select.dataset.customSelect = 'true';
        new CustomSelect(select);
    });
}
