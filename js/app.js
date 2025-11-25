// ==================== 主应用模块 ====================
// 协调所有模块,处理用户交互

class LanguageLearningApp {
    constructor() {
        // 初始化模块
        this.aiGenerator = new AIGenerator();
        this.voicePlayer = new VoicePlayer();

        // 数据
        this.sentences = [];
        this.currentFilter = 'all'; // 'all' 或 'study'

        // DOM元素
        this.initDOMElements();

        // 设置语音播放器回调
        this.setupVoicePlayerCallbacks();

        // 绑定事件
        this.bindEvents();

        // 初始化语音选择器
        this.initVoiceSelectors();
    }

    /**
     * 初始化DOM元素引用
     */
    initDOMElements() {
        // 生成器
        this.scenarioInput = document.getElementById('scenario-input');
        this.generateBtn = document.getElementById('generate-btn');
        this.loadingIndicator = document.getElementById('loading-indicator');

        // 播放器
        this.voiceJPSelect = document.getElementById('voice-jp');
        this.voiceCNSelect = document.getElementById('voice-cn');
        this.playAllBtn = document.getElementById('play-all-btn');
        this.playStudyBtn = document.getElementById('play-study-btn');
        this.pauseBtn = document.getElementById('pause-btn');
        this.pauseText = document.getElementById('pause-text');
        this.stopBtn = document.getElementById('stop-btn');
        this.playerStatus = document.getElementById('player-status');

        // 句子列表
        this.sentencesList = document.getElementById('sentences-list');
        this.sentenceCount = document.getElementById('sentence-count');
        this.filterTabs = document.querySelectorAll('.tab-btn');

        // 待学习列表
        this.studyList = document.getElementById('study-list');
        this.studyCount = document.getElementById('study-count');
    }

    /**
     * 设置语音播放器回调
     */
    setupVoicePlayerCallbacks() {
        // 状态更新回调
        this.voicePlayer.onStatusChange = (message) => {
            this.playerStatus.textContent = message;
        };

        // 句子切换回调
        this.voicePlayer.onSentenceChange = (sentenceId) => {
            // 移除所有active类
            document.querySelectorAll('.sentence-card').forEach(card => {
                card.classList.remove('active');
            });

            // 高亮当前播放的句子
            if (sentenceId) {
                const card = document.querySelector(`[data-id="${sentenceId}"]`);
                if (card) {
                    card.classList.add('active');
                    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }
        };
    }

    /**
     * 绑定事件
     */
    bindEvents() {
        // 生成按钮
        this.generateBtn.addEventListener('click', () => this.handleGenerate());

        // 回车键生成
        this.scenarioInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handleGenerate();
            }
        });

        // CSV上传
        const csvUpload = document.getElementById('csv-upload');
        csvUpload.addEventListener('change', (e) => this.handleCSVUpload(e));

        // 播放控制
        this.playAllBtn.addEventListener('click', () => this.handlePlayAll());
        this.playStudyBtn.addEventListener('click', () => this.handlePlayStudy());
        this.pauseBtn.addEventListener('click', () => this.handlePause());
        this.stopBtn.addEventListener('click', () => this.handleStop());

        // 语音选择
        this.voiceJPSelect.addEventListener('change', (e) => {
            this.voicePlayer.setJPVoice(e.target.value);
        });
        this.voiceCNSelect.addEventListener('change', (e) => {
            this.voicePlayer.setCNVoice(e.target.value);
        });

        // 过滤标签
        this.filterTabs.forEach(tab => {
            tab.addEventListener('click', () => this.handleFilterChange(tab));
        });
    }

    /**
     * 初始化语音选择器
     */
    initVoiceSelectors() {
        // 延迟初始化,等待语音加载
        setTimeout(() => {
            this.populateVoiceSelectors();
            this.playerStatus.textContent = '准备就绪';
        }, 1000);
    }

    /**
     * 填充语音选择器
     */
    populateVoiceSelectors() {
        // 清空
        this.voiceJPSelect.innerHTML = '';
        this.voiceCNSelect.innerHTML = '';

        // 日语语音
        const jpVoices = this.voicePlayer.getJPVoices();
        jpVoices.forEach(voice => {
            const option = document.createElement('option');
            option.value = voice.name;
            option.textContent = `${voice.name} (${voice.lang})`;
            if (this.voicePlayer.selectedJPVoice && voice.name === this.voicePlayer.selectedJPVoice.name) {
                option.selected = true;
            }
            this.voiceJPSelect.appendChild(option);
        });

        // 中文语音
        const cnVoices = this.voicePlayer.getCNVoices();
        cnVoices.forEach(voice => {
            const option = document.createElement('option');
            option.value = voice.name;
            option.textContent = `${voice.name} (${voice.lang})`;
            if (this.voicePlayer.selectedCNVoice && voice.name === this.voicePlayer.selectedCNVoice.name) {
                option.selected = true;
            }
            this.voiceCNSelect.appendChild(option);
        });

        // 如果没有找到语音,显示提示
        if (jpVoices.length === 0) {
            this.voiceJPSelect.innerHTML = '<option>未检测到日语语音</option>';
        }
        if (cnVoices.length === 0) {
            this.voiceCNSelect.innerHTML = '<option>未检测到中文语音</option>';
        }
    }

    /**
     * 处理生成句子
     */
    async handleGenerate() {
        const scenario = this.scenarioInput.value.trim();

        if (!scenario) {
            alert('请输入学习场景');
            return;
        }

        // 显示加载状态
        this.generateBtn.disabled = true;
        this.loadingIndicator.classList.remove('hidden');
        this.playerStatus.textContent = 'AI正在生成句子...';

        try {
            // 调用AI生成
            this.sentences = await this.aiGenerator.generateSentences(scenario);

            // 渲染句子列表
            this.renderSentences();

            // 启用播放按钮
            this.playAllBtn.disabled = false;

            // 更新状态
            this.playerStatus.textContent = `成功生成 ${this.sentences.length} 句`;

        } catch (error) {
            console.error('生成失败:', error);
            this.playerStatus.textContent = '生成失败,请重试';
        } finally {
            this.generateBtn.disabled = false;
            this.loadingIndicator.classList.add('hidden');
        }
    }

    /**
     * 处理CSV文件上传
     */
    async handleCSVUpload(event) {
        const file = event.target.files[0];
        if (!file) return;

        // 显示加载状态
        this.loadingIndicator.classList.remove('hidden');
        this.playerStatus.textContent = '正在读取CSV文件...';

        try {
            const text = await this.readFileAsText(file);
            const parsedSentences = this.parseCSV(text);

            if (parsedSentences.length === 0) {
                alert('CSV文件格式不正确或没有有效数据');
                return;
            }

            // 更新句子列表
            this.sentences = parsedSentences;

            // 渲染句子列表
            this.renderSentences();

            // 启用播放按钮
            this.playAllBtn.disabled = false;

            // 更新状态
            this.playerStatus.textContent = `成功导入 ${this.sentences.length} 句`;

        } catch (error) {
            console.error('CSV读取失败:', error);
            alert('CSV文件读取失败,请检查文件格式');
            this.playerStatus.textContent = 'CSV导入失败';
        } finally {
            this.loadingIndicator.classList.add('hidden');
            // 清空input,允许重复上传同一文件
            event.target.value = '';
        }
    }

    /**
     * 读取文件为文本
     */
    readFileAsText(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => resolve(e.target.result);
            reader.onerror = reject;
            reader.readAsText(file, 'UTF-8');
        });
    }

    /**
     * 解析CSV文件
     * 自动识别语言列(支持中日、中英、中韩等)
     */
    parseCSV(text) {
        const lines = text.split(/\r?\n/).filter(line => line.trim());
        if (lines.length < 2) return [];

        // 解析表头
        const headers = this.parseCSVLine(lines[0]);

        // 自动识别列索引
        const columnIndices = this.detectLanguageColumns(headers);

        if (columnIndices.foreign === -1 || columnIndices.chinese === -1) {
            // 如果没有找到表头,尝试使用固定列(兼容旧格式)
            console.log('未找到语言列表头,使用默认列索引');
            columnIndices.foreign = 4; // japanese列
            columnIndices.chinese = 5; // chinese列
        }

        // 解析数据行
        const sentences = [];
        for (let i = 1; i < lines.length; i++) {
            const row = this.parseCSVLine(lines[i]);

            if (row.length > Math.max(columnIndices.foreign, columnIndices.chinese)) {
                const foreign = row[columnIndices.foreign]?.trim();
                const chinese = row[columnIndices.chinese]?.trim();

                if (foreign && chinese) {
                    sentences.push({
                        id: sentences.length + 1,
                        jp: foreign,  // 使用jp字段存储外语(可能是日语、英语、韩语等)
                        cn: chinese,
                        inStudy: false
                    });
                }
            }
        }

        return sentences;
    }

    /**
     * 解析CSV行(处理引号和逗号)
     */
    parseCSVLine(line) {
        const result = [];
        let current = '';
        let inQuotes = false;

        for (let i = 0; i < line.length; i++) {
            const char = line[i];
            const nextChar = line[i + 1];

            if (char === '"') {
                if (inQuotes && nextChar === '"') {
                    // 双引号转义
                    current += '"';
                    i++;
                } else {
                    // 切换引号状态
                    inQuotes = !inQuotes;
                }
            } else if (char === ',' && !inQuotes) {
                // 字段分隔符
                result.push(current);
                current = '';
            } else {
                current += char;
            }
        }

        result.push(current);
        return result;
    }

    /**
     * 检测语言列
     * 支持: 日语、英语、韩语等外语 + 中文
     */
    detectLanguageColumns(headers) {
        let foreignIndex = -1;
        let chineseIndex = -1;

        headers.forEach((header, index) => {
            const h = header.toLowerCase().trim();

            // 检测外语列(日语、英语、韩语等)
            if (h.includes('japanese') || h.includes('日语') || h.includes('jp') ||
                h.includes('english') || h.includes('英语') || h.includes('en') ||
                h.includes('korean') || h.includes('韩语') || h.includes('ko') ||
                h.includes('foreign') || h.includes('外语')) {
                foreignIndex = index;
            }

            // 检测中文列
            if (h.includes('chinese') || h.includes('中文') || h.includes('cn') ||
                h.includes('中国语') || h.includes('汉语')) {
                chineseIndex = index;
            }
        });

        return { foreign: foreignIndex, chinese: chineseIndex };
    }


    /**
     * 渲染句子列表
     */
    renderSentences() {
        // 根据过滤器筛选
        let displaySentences = this.sentences;
        if (this.currentFilter === 'study') {
            displaySentences = this.sentences.filter(s => s.inStudy);
        }

        // 更新计数
        this.sentenceCount.textContent = displaySentences.length;

        // 清空列表
        this.sentencesList.innerHTML = '';

        // 如果没有句子,显示空状态
        if (displaySentences.length === 0) {
            const emptyState = document.createElement('div');
            emptyState.className = 'empty-state';
            emptyState.innerHTML = `
                <div class="empty-icon">📭</div>
                <p>${this.currentFilter === 'study' ? '待学习列表为空' : '还没有生成句子'}</p>
                <p class="empty-hint">${this.currentFilter === 'study' ? '点击句子卡片上的"添加到待学习"按钮来收藏句子' : '在上方输入场景并点击生成按钮开始学习'}</p>
            `;
            this.sentencesList.appendChild(emptyState);
            return;
        }

        // 渲染句子卡片
        displaySentences.forEach(sentence => {
            const card = this.createSentenceCard(sentence);
            this.sentencesList.appendChild(card);
        });
    }

    /**
     * 创建句子卡片
     */
    createSentenceCard(sentence) {
        const card = document.createElement('div');
        card.className = 'sentence-card';
        card.dataset.id = sentence.id;

        if (sentence.inStudy) {
            card.classList.add('in-study');
        }

        card.innerHTML = `
            <div class="sentence-header">
                <span class="sentence-number">#${sentence.id}</span>
                <div class="sentence-actions">
                    <button class="icon-btn play-btn" title="播放这句">▶️</button>
                    <button class="icon-btn study-btn ${sentence.inStudy ? 'active' : ''}" title="${sentence.inStudy ? '从待学习移除' : '添加到待学习'}">
                        ${sentence.inStudy ? '✓' : '📚'}
                    </button>
                </div>
            </div>
            <div class="sentence-content">
                <textarea class="sentence-jp" rows="1">${sentence.jp}</textarea>
                <textarea class="sentence-cn" rows="1">${sentence.cn}</textarea>
            </div>
        `;

        // 绑定事件
        const playBtn = card.querySelector('.play-btn');
        const studyBtn = card.querySelector('.study-btn');
        const jpTextarea = card.querySelector('.sentence-jp');
        const cnTextarea = card.querySelector('.sentence-cn');

        // 播放按钮
        playBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.handlePlaySingle(sentence);
        });

        // 待学习按钮
        studyBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.handleToggleStudy(sentence);
        });

        // 文本编辑
        jpTextarea.addEventListener('input', () => {
            sentence.jp = jpTextarea.value;
            this.autoResize(jpTextarea);
        });

        cnTextarea.addEventListener('input', () => {
            sentence.cn = cnTextarea.value;
            this.autoResize(cnTextarea);
        });

        // 初始化自动调整高度
        this.autoResize(jpTextarea);
        this.autoResize(cnTextarea);

        return card;
    }

    /**
     * 自动调整textarea高度
     */
    autoResize(textarea) {
        textarea.style.height = 'auto';
        textarea.style.height = textarea.scrollHeight + 'px';
    }

    /**
     * 播放单句
     */
    async handlePlaySingle(sentence) {
        // 停止当前播放
        this.voicePlayer.stop();

        // 更新按钮状态
        this.stopBtn.disabled = false;
        this.playAllBtn.disabled = true;
        this.playStudyBtn.disabled = true;

        // 高亮当前句子
        document.querySelectorAll('.sentence-card').forEach(card => {
            card.classList.remove('active');
        });
        const card = document.querySelector(`[data-id="${sentence.id}"]`);
        if (card) {
            card.classList.add('active');
        }

        // 播放
        await this.voicePlayer.playSingle(sentence);

        // 播放完成后恢复按钮状态
        this.stopBtn.disabled = true;
        this.playAllBtn.disabled = false;
        this.playStudyBtn.disabled = false;

        // 移除高亮
        if (card) {
            card.classList.remove('active');
        }
    }

    /**
     * 播放全部
     */
    handlePlayAll() {
        if (this.sentences.length === 0) {
            alert('请先生成句子');
            return;
        }

        // 更新按钮状态
        this.stopBtn.disabled = false;
        this.pauseBtn.disabled = false;
        this.playAllBtn.disabled = true;
        this.playStudyBtn.disabled = true;

        // 开始播放
        this.voicePlayer.playAll(this.sentences);
    }

    /**
     * 播放待学习列表
     */
    handlePlayStudy() {
        const studySentences = this.sentences.filter(s => s.inStudy);

        if (studySentences.length === 0) {
            alert('待学习列表为空,请先添加句子');
            return;
        }

        // 更新按钮状态
        this.stopBtn.disabled = false;
        this.pauseBtn.disabled = false;
        this.playAllBtn.disabled = true;
        this.playStudyBtn.disabled = true;

        // 开始播放
        this.voicePlayer.playStudyList(this.sentences);
    }

    /**
     * 停止播放
     */
    handleStop() {
        this.voicePlayer.stop();

        // 恢复按钮状态
        this.stopBtn.disabled = true;
        this.pauseBtn.disabled = true;
        this.playAllBtn.disabled = false;
        this.playStudyBtn.disabled = false;

        // 重置暂停按钮文本
        this.pauseText.textContent = '暂停';
    }

    /**
     * 暂停/继续播放
     */
    handlePause() {
        if (this.voicePlayer.isPaused) {
            // 当前是暂停状态,点击后继续播放
            this.voicePlayer.resume();
            this.pauseText.textContent = '暂停';
            this.pauseBtn.classList.remove('btn-warning');
            this.pauseBtn.classList.add('btn-warning');
        } else {
            // 当前在播放,点击后暂停
            this.voicePlayer.pause();
            this.pauseText.textContent = '继续';
        }
    }

    /**
     * 切换待学习状态
     */
    handleToggleStudy(sentence) {
        sentence.inStudy = !sentence.inStudy;

        // 重新渲染
        this.renderSentences();
        this.renderStudyList();

        // 更新待学习按钮状态
        this.playStudyBtn.disabled = this.sentences.filter(s => s.inStudy).length === 0;
    }

    /**
     * 渲染待学习列表
     */
    renderStudyList() {
        const studySentences = this.sentences.filter(s => s.inStudy);

        // 更新计数
        this.studyCount.textContent = studySentences.length;

        // 清空列表
        this.studyList.innerHTML = '';

        // 如果为空
        if (studySentences.length === 0) {
            this.studyList.innerHTML = `
                <div class="empty-state-small">
                    点击句子卡片上的"添加到待学习"按钮来收藏句子
                </div>
            `;
            return;
        }

        // 渲染
        studySentences.forEach(sentence => {
            const item = document.createElement('div');
            item.className = 'study-item';
            item.innerHTML = `
                <div class="study-item-content">
                    <div class="study-item-jp">${sentence.jp}</div>
                    <div class="study-item-cn">${sentence.cn}</div>
                </div>
                <button class="icon-btn remove-btn" title="移除">✕</button>
            `;

            // 移除按钮
            const removeBtn = item.querySelector('.remove-btn');
            removeBtn.addEventListener('click', () => {
                this.handleToggleStudy(sentence);
            });

            this.studyList.appendChild(item);
        });
    }

    /**
     * 处理过滤器切换
     */
    handleFilterChange(tab) {
        // 更新active状态
        this.filterTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        // 更新过滤器
        this.currentFilter = tab.dataset.filter;

        // 重新渲染
        this.renderSentences();
    }
}

// ==================== 应用启动 ====================
// 等待DOM加载完成后启动应用
document.addEventListener('DOMContentLoaded', () => {
    window.app = new LanguageLearningApp();
    console.log('🎓 AI日语学习助手已启动');
});
