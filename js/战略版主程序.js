// ==================== 战略版主程序 ====================
// "即学即用"核心逻辑

class StrategicLearningApp {
    constructor() {
        // 数据
        this.currentScenario = null;
        this.sentences = [];
        this.stats = {
            learned: 0,
            mastered: 0,
            time: 0,
            starred: 0
        };

        // 语音播放器(复用之前的)
        this.voicePlayer = new VoicePlayer();

        // 初始化
        this.init();
    }

    init() {
        this.renderHotScenarios();
        this.renderMyScenarios();
        this.bindEvents();
        this.initVoicePlayer();
    }

    // 渲染热门场景
    renderHotScenarios() {
        const container = document.getElementById('hot-scenarios');
        const { hotScenarios } = window.StrategicData;

        container.innerHTML = hotScenarios.map(scenario => `
            <div class="scenario-card" data-id="${scenario.id}">
                <div class="scenario-card-header">
                    <span class="scenario-icon">${scenario.icon}</span>
                    <span class="scenario-badge">${scenario.badge}</span>
                </div>
                <div class="scenario-title">${scenario.title}</div>
                <div class="scenario-meta">
                    <span>📝 ${scenario.sentences}句</span>
                    <span>⏱️ ${scenario.time}</span>
                </div>
                <div class="scenario-desc">${scenario.description}</div>
            </div>
        `).join('');

        // 绑定点击事件
        container.querySelectorAll('.scenario-card').forEach(card => {
            card.addEventListener('click', () => {
                const id = card.dataset.id;
                this.loadScenario(id);
            });
        });
    }

    // 渲染我的场景
    renderMyScenarios() {
        const container = document.getElementById('my-scenario-list');
        const { myScenarios } = window.StrategicData;

        container.innerHTML = myScenarios.map(scenario => `
            <div class="scenario-item" data-id="${scenario.id}">
                <div class="scenario-item-content">
                    <div class="scenario-item-title">${scenario.title}</div>
                    <div class="scenario-item-meta">
                        ${scenario.sentences}句 · 掌握度${scenario.mastery}% · ${scenario.lastUsed}使用
                    </div>
                </div>
                <button class="btn-text">开始学习 →</button>
            </div>
        `).join('');
    }

    // 加载场景
    loadScenario(scenarioId) {
        const { hotScenarios } = window.StrategicData;
        const scenario = hotScenarios.find(s => s.id === scenarioId);

        if (!scenario) return;

        this.currentScenario = scenario;
        this.sentences = scenario.sentences_data.map((s, i) => ({
            id: i + 1,
            ...s,
            starred: false,
            mastered: false,
            playCount: 0
        }));

        // 显示学习区域
        document.querySelector('.hero-section').classList.add('hidden');
        document.querySelector('.quick-scenarios').classList.add('hidden');
        document.querySelector('.my-scenarios').classList.add('hidden');
        document.getElementById('learning-area').classList.remove('hidden');

        // 更新标题
        document.getElementById('current-scenario-title').textContent = scenario.title;
        document.getElementById('sentence-total').textContent = `${scenario.sentences}句`;
        document.getElementById('estimated-time').textContent = scenario.time;

        // 渲染句子
        this.renderSentences();

        // 渲染实战建议
        this.renderTips(scenario.tips);
    }

    // 渲染句子列表
    renderSentences() {
        const container = document.getElementById('sentences-grid-new');

        container.innerHTML = this.sentences.map(s => `
            <div class="sentence-card ${s.starred ? 'starred' : ''} ${s.mastered ? 'mastered' : ''}" 
                 data-id="${s.id}">
                <div class="sentence-header">
                    <span class="sentence-number">#${s.id}</span>
                    <div class="sentence-actions">
                        <button class="icon-btn play-btn" title="播放">▶️</button>
                        <button class="icon-btn star-btn ${s.starred ? 'active' : ''}" title="标记重点">
                            ${s.starred ? '⭐' : '☆'}
                        </button>
                        <button class="icon-btn master-btn ${s.mastered ? 'active' : ''}" title="已掌握">
                            ${s.mastered ? '✓' : '○'}
                        </button>
                    </div>
                </div>
                <div class="sentence-content">
                    <div class="sentence-jp">${s.jp}</div>
                    <div class="sentence-cn">${s.cn}</div>
                    <div class="sentence-context">💡 ${s.context}</div>
                </div>
                <div class="sentence-stats">
                    已播放 ${s.playCount} 次
                </div>
            </div>
        `).join('');

        // 绑定事件
        this.bindSentenceEvents();
    }

    // 绑定句子事件
    bindSentenceEvents() {
        document.querySelectorAll('.play-btn').forEach((btn, index) => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.playSingle(index);
            });
        });

        document.querySelectorAll('.star-btn').forEach((btn, index) => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleStar(index);
            });
        });

        document.querySelectorAll('.master-btn').forEach((btn, index) => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleMaster(index);
            });
        });
    }

    // 播放单句
    async playSingle(index) {
        const sentence = this.sentences[index];
        sentence.playCount++;
        await this.voicePlayer.playSingle(sentence);
        this.updateStats();
        this.renderSentences();
    }

    // 切换重点标记
    toggleStar(index) {
        this.sentences[index].starred = !this.sentences[index].starred;
        this.updateStats();
        this.renderSentences();
    }

    // 切换掌握状态
    toggleMaster(index) {
        this.sentences[index].mastered = !this.sentences[index].mastered;
        this.updateStats();
        this.renderSentences();
    }

    // 更新统计
    updateStats() {
        this.stats.starred = this.sentences.filter(s => s.starred).length;
        this.stats.mastered = this.sentences.filter(s => s.mastered).length;
        this.stats.learned = this.sentences.filter(s => s.playCount > 0).length;

        document.getElementById('stat-learned').textContent = this.stats.learned;
        document.getElementById('stat-mastered').textContent = this.stats.mastered;
        document.getElementById('stat-starred').textContent = this.stats.starred;

        // 更新掌握度
        const masteryPercent = Math.round((this.stats.mastered / this.sentences.length) * 100);
        document.getElementById('mastery-level').textContent = `掌握度 ${masteryPercent}%`;

        // 更新播放按钮状态
        document.getElementById('play-starred-new').disabled = this.stats.starred === 0;
    }

    // 渲染实战建议
    renderTips(tips) {
        const container = document.getElementById('practical-tips-content');
        container.innerHTML = `
            <ul style="padding-left: 1.5rem; line-height: 2;">
                ${tips.map(tip => `<li>${tip}</li>`).join('')}
            </ul>
        `;
    }

    // 绑定事件
    bindEvents() {
        // 返回首页
        document.getElementById('back-to-home').addEventListener('click', () => {
            document.querySelector('.hero-section').classList.remove('hidden');
            document.querySelector('.quick-scenarios').classList.remove('hidden');
            document.querySelector('.my-scenarios').classList.remove('hidden');
            document.getElementById('learning-area').classList.add('hidden');
        });

        // 快速生成
        document.getElementById('quick-generate-btn').addEventListener('click', () => {
            const input = document.getElementById('scenario-quick-input').value;
            if (input.trim()) {
                alert('AI生成功能开发中...\n当前输入: ' + input);
            }
        });

        // 播放控制
        document.getElementById('play-all-new').addEventListener('click', () => {
            this.playAll();
        });

        document.getElementById('play-starred-new').addEventListener('click', () => {
            this.playStarred();
        });

        document.getElementById('pause-new').addEventListener('click', () => {
            this.handlePause();
        });

        document.getElementById('stop-new').addEventListener('click', () => {
            this.voicePlayer.stop();
            this.updateButtonStates(false);
        });

        // 倒计时模式
        document.getElementById('countdown-mode').addEventListener('change', (e) => {
            document.getElementById('countdown-settings').classList.toggle('hidden', !e.target.checked);
        });

        // 导出小抄
        document.getElementById('export-cheatsheet').addEventListener('click', () => {
            this.exportCheatsheet();
        });

        // CSV导入
        document.getElementById('import-csv').addEventListener('click', () => {
            document.getElementById('csv-file-input').click();
        });
    }

    // 播放全部
    async playAll() {
        this.updateButtonStates(true);
        await this.voicePlayer.playAll(this.sentences);
        this.updateButtonStates(false);
    }

    // 播放重点
    async playStarred() {
        const starred = this.sentences.filter(s => s.starred);
        if (starred.length === 0) {
            alert('还没有标记重点句子');
            return;
        }
        this.updateButtonStates(true);
        await this.voicePlayer.playAll(starred);
        this.updateButtonStates(false);
    }

    // 暂停/继续
    handlePause() {
        if (this.voicePlayer.isPaused) {
            this.voicePlayer.resume();
            document.getElementById('pause-text-new').textContent = '暂停';
        } else {
            this.voicePlayer.pause();
            document.getElementById('pause-text-new').textContent = '继续';
        }
    }

    // 更新按钮状态
    updateButtonStates(playing) {
        document.getElementById('play-all-new').disabled = playing;
        document.getElementById('play-starred-new').disabled = playing || this.stats.starred === 0;
        document.getElementById('pause-new').disabled = !playing;
        document.getElementById('stop-new').disabled = !playing;
    }

    // 导出小抄
    exportCheatsheet() {
        if (!this.currentScenario) {
            alert('请先选择一个场景');
            return;
        }

        let text = `📋 ${this.currentScenario.title} - 紧急备用小抄\n\n`;
        this.sentences.forEach(s => {
            text += `${s.jp}\n${s.cn}\n(${s.context})\n\n`;
        });

        // 创建下载
        const blob = new Blob([text], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${this.currentScenario.title}_小抄.txt`;
        a.click();
        URL.revokeObjectURL(url);
    }

    // 初始化语音播放器
    initVoicePlayer() {
        setTimeout(() => {
            const jpSelect = document.getElementById('voice-jp-new');
            const cnSelect = document.getElementById('voice-cn-new');

            // 填充语音选项
            this.voicePlayer.getJPVoices().forEach(voice => {
                const option = document.createElement('option');
                option.value = voice.name;
                option.textContent = voice.name;
                jpSelect.appendChild(option);
            });

            this.voicePlayer.getCNVoices().forEach(voice => {
                const option = document.createElement('option');
                option.value = voice.name;
                option.textContent = voice.name;
                cnSelect.appendChild(option);
            });

            // 绑定change事件
            jpSelect.addEventListener('change', (e) => {
                this.voicePlayer.setJPVoice(e.target.value);
            });

            cnSelect.addEventListener('change', (e) => {
                this.voicePlayer.setCNVoice(e.target.value);
            });

            document.getElementById('player-status-new').textContent = '准备就绪';
        }, 1000);
    }
}

// 启动应用
document.addEventListener('DOMContentLoaded', () => {
    window.strategicApp = new StrategicLearningApp();
    console.log('⚡ 即学即用 - 战略版已启动');
});
