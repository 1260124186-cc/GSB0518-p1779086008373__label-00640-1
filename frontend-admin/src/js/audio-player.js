// Audio Player Component - 音频播放器组件
export class AudioPlayer {
    constructor(container, storyText, storyTitle) {
        this.container = container;
        this.storyText = storyText;
        this.storyTitle = storyTitle;
        this.isPlaying = false;
        this.synthesis = window.speechSynthesis;
        this.utterance = null;
        this.progressInterval = null;
        this.startTime = null;
        this.duration = null;
        this.init();
    }

    init() {
        this.render();
        this.bindEvents();
    }

    render() {
        this.container.innerHTML = `
            <div class="audio-player-container">
                <button class="audio-play-btn" id="audioPlayBtn">
                    <span class="audio-icon">▶</span>
                </button>
                <div class="audio-info">
                    <div class="audio-title">访谈录音</div>
                    <div class="audio-subtitle">听听他们的心路历程</div>
                    <div class="audio-progress" id="audioProgress" style="display: none;">
                        <div class="audio-progress-bar">
                            <div class="audio-progress-fill" id="audioProgressFill"></div>
                        </div>
                    </div>
                </div>
                <div class="audio-controls">
                    <button class="audio-stop-btn" id="audioStopBtn" style="display: none;" title="停止">
                        <span>⏹</span>
                    </button>
                </div>
            </div>
        `;
    }

    bindEvents() {
        const playBtn = this.container.querySelector('#audioPlayBtn');
        const stopBtn = this.container.querySelector('#audioStopBtn');

        if (playBtn) {
            playBtn.addEventListener('click', () => this.togglePlay());
        }

        if (stopBtn) {
            stopBtn.addEventListener('click', () => this.stop());
        }

        // 监听语音合成事件
        if (this.synthesis) {
            this.synthesis.onend = () => {
                this.onEnd();
            };

            this.synthesis.onerror = () => {
                this.onEnd();
            };
        }
    }

    togglePlay() {
        if (this.isPlaying) {
            this.pause();
        } else {
            this.play();
        }
    }

    play() {
        if (!this.synthesis) {
            console.warn('浏览器不支持语音合成功能');
            return;
        }

        // 停止当前播放
        this.synthesis.cancel();

        // 创建新的语音合成
        this.utterance = new SpeechSynthesisUtterance();
        this.utterance.text = `${this.storyTitle}。${this.storyText}`;
        this.utterance.lang = 'zh-CN';
        this.utterance.rate = 0.9; // 语速
        this.utterance.pitch = 1; // 音调
        this.utterance.volume = 1; // 音量

        // 估算播放时长（基于文本长度和语速）
        const textLength = this.utterance.text.length;
        const estimatedDuration = (textLength / 3) * 1000 / this.utterance.rate; // 粗略估算：每3个字符约1秒，考虑语速
        this.duration = estimatedDuration;
        this.startTime = Date.now();

        // 开始播放
        this.synthesis.speak(this.utterance);
        this.isPlaying = true;
        this.updateUI();

        // 显示进度条
        const progress = this.container.querySelector('#audioProgress');
        const progressFill = this.container.querySelector('#audioProgressFill');
        if (progress) progress.style.display = 'block';

        // 同步进度
        this.syncProgress(progressFill);
    }

    pause() {
        if (this.synthesis && this.isPlaying) {
            this.synthesis.pause();
            this.isPlaying = false;
            this.updateUI();

            // 清除进度定时器
            if (this.progressInterval) {
                clearInterval(this.progressInterval);
                this.progressInterval = null;
            }
        }
    }

    stop() {
        if (this.synthesis) {
            this.synthesis.cancel();
        }
        this.isPlaying = false;
        this.updateUI();

        // 清除进度定时器
        if (this.progressInterval) {
            clearInterval(this.progressInterval);
            this.progressInterval = null;
        }

        const progress = this.container.querySelector('#audioProgress');
        if (progress) progress.style.display = 'none';

        const progressFill = this.container.querySelector('#audioProgressFill');
        if (progressFill) progressFill.style.width = '0%';

        this.startTime = null;
        this.duration = null;
    }

    onEnd() {
        this.isPlaying = false;
        this.updateUI();

        // 清除进度定时器
        if (this.progressInterval) {
            clearInterval(this.progressInterval);
            this.progressInterval = null;
        }

        const progress = this.container.querySelector('#audioProgress');
        if (progress) progress.style.display = 'none';

        const progressFill = this.container.querySelector('#audioProgressFill');
        if (progressFill) progressFill.style.width = '100%';

        // 延迟重置进度条
        setTimeout(() => {
            if (progressFill) progressFill.style.width = '0%';
        }, 300);

        this.startTime = null;
        this.duration = null;
    }

    updateUI() {
        const playBtn = this.container.querySelector('#audioPlayBtn');
        const stopBtn = this.container.querySelector('#audioStopBtn');
        const icon = this.container.querySelector('.audio-icon');

        if (playBtn) {
            if (this.isPlaying) {
                playBtn.classList.add('playing');
                if (icon) icon.textContent = '⏸';
            } else {
                playBtn.classList.remove('playing');
                if (icon) icon.textContent = '▶';
            }
        }

        if (stopBtn) {
            stopBtn.style.display = this.isPlaying ? 'flex' : 'none';
        }
    }

    syncProgress(progressFill) {
        if (!progressFill || !this.startTime || !this.duration) return;

        // 清除之前的定时器
        if (this.progressInterval) {
            clearInterval(this.progressInterval);
        }

        this.progressInterval = setInterval(() => {
            if (!this.isPlaying || !this.startTime || !this.duration) {
                if (this.progressInterval) {
                    clearInterval(this.progressInterval);
                    this.progressInterval = null;
                }
                return;
            }

            const elapsed = Date.now() - this.startTime;
            const progress = Math.min((elapsed / this.duration) * 100, 100);

            progressFill.style.width = `${progress}%`;

            // 如果进度达到100%，停止定时器
            if (progress >= 100) {
                clearInterval(this.progressInterval);
                this.progressInterval = null;
            }
        }, 100);
    }
}
