// ==================== 语音播放模块 ====================
// 处理语音合成和播放逻辑

class VoicePlayer {
    constructor() {
        this.synth = window.speechSynthesis;
        this.voices = [];
        this.isPlaying = false;
        this.isPaused = false;  // 新增:暂停状态
        this.currentIndex = 0;
        this.playMode = 'all'; // 'all' 或 'study'
        this.sentences = [];

        // 选中的语音
        this.selectedJPVoice = null;
        this.selectedCNVoice = null;

        // 回调函数
        this.onStatusChange = null;
        this.onSentenceChange = null;

        // 初始化
        this.loadVoices();
    }

    /**
     * 加载可用的语音
     */
    loadVoices() {
        // 获取语音列表
        const loadVoiceList = () => {
            this.voices = this.synth.getVoices();

            // 过滤日语和中文语音
            this.jpVoices = this.voices.filter(v =>
                v.lang.includes('ja') || v.lang.includes('JP')
            );
            this.cnVoices = this.voices.filter(v =>
                v.lang.includes('zh') || v.lang.includes('CN')
            );

            // 设置默认语音
            this.selectedJPVoice = this.jpVoices.find(v =>
                v.name.includes('Google') || v.name.includes('Kyoko') || v.name.includes('Otoya')
            ) || this.jpVoices[0];

            this.selectedCNVoice = this.cnVoices.find(v =>
                v.name.includes('Google') || v.name.includes('Tingting')
            ) || this.cnVoices[0];
        };

        // Chrome需要监听voiceschanged事件
        if (this.synth.onvoiceschanged !== undefined) {
            this.synth.onvoiceschanged = loadVoiceList;
        }

        // 立即尝试加载
        loadVoiceList();

        // 延迟再次加载(兜底)
        setTimeout(loadVoiceList, 500);
    }

    /**
     * 设置日语语音
     */
    setJPVoice(voiceName) {
        this.selectedJPVoice = this.voices.find(v => v.name === voiceName);
    }

    /**
     * 设置中文语音
     */
    setCNVoice(voiceName) {
        this.selectedCNVoice = this.voices.find(v => v.name === voiceName);
    }

    /**
     * 播放单句 - 2x日语 + 1x中文 + 2x日语
     */
    async playSingle(sentence) {
        if (!sentence) return;

        this.isPlaying = true;
        this.updateStatus(`播放: ${sentence.jp}`);

        try {
            // 第1遍日语
            await this.speak(sentence.jp, 'ja', 1.0);
            if (!this.isPlaying) return;

            // 第2遍日语
            await this.speak(sentence.jp, 'ja', 1.0);
            if (!this.isPlaying) return;

            // 1遍中文
            await this.speak(sentence.cn, 'zh', 1.0);
            if (!this.isPlaying) return;

            // 第3遍日语(稍慢)
            await this.speak(sentence.jp, 'ja', 0.85);
            if (!this.isPlaying) return;

            // 第4遍日语
            await this.speak(sentence.jp, 'ja', 1.0);

        } catch (error) {
            console.log('播放被中断');
        }
    }

    /**
     * 播放全部句子
     */
    async playAll(sentences) {
        this.sentences = sentences;
        this.playMode = 'all';
        this.currentIndex = 0;
        this.isPlaying = true;

        await this.playSequence();
    }

    /**
     * 播放待学习列表
     */
    async playStudyList(sentences) {
        const studySentences = sentences.filter(s => s.inStudy);
        if (studySentences.length === 0) {
            this.updateStatus('待学习列表为空');
            return;
        }

        this.sentences = studySentences;
        this.playMode = 'study';
        this.currentIndex = 0;
        this.isPlaying = true;

        await this.playSequence();
    }

    /**
     * 播放序列
     */
    async playSequence() {
        while (this.currentIndex < this.sentences.length && this.isPlaying) {
            // 检查是否暂停
            if (this.isPaused) {
                return; // 暂停时退出,保持currentIndex不变
            }

            const sentence = this.sentences[this.currentIndex];

            // 通知当前播放的句子
            if (this.onSentenceChange) {
                this.onSentenceChange(sentence.id);
            }

            // 播放当前句子
            await this.playSingle(sentence);

            // 如果还在播放且未暂停,继续下一句
            if (this.isPlaying && !this.isPaused) {
                this.currentIndex++;
                // 句子之间的间隔
                await this.delay(800);
            }
        }

        // 播放完成
        if (this.isPlaying && !this.isPaused) {
            this.stop();
            this.updateStatus('播放完成');
        }
    }

    /**
     * 停止播放
     */
    stop() {
        this.isPlaying = false;
        this.isPaused = false;
        this.synth.cancel();
        this.updateStatus('已停止');

        if (this.onSentenceChange) {
            this.onSentenceChange(null);
        }
    }

    /**
     * 暂停播放
     */
    pause() {
        if (!this.isPlaying || this.isPaused) return;

        this.isPaused = true;
        this.synth.cancel(); // 停止当前语音
        this.updateStatus(`已暂停 - 位置: 第${this.currentIndex + 1}句`);
    }

    /**
     * 继续播放
     */
    async resume() {
        if (!this.isPaused) return;

        this.isPaused = false;
        this.updateStatus('继续播放...');

        // 从当前位置继续播放
        await this.playSequence();
    }

    /**
     * 语音合成
     */
    speak(text, lang, rate) {
        return new Promise((resolve, reject) => {
            if (!this.isPlaying) {
                return reject('已停止');
            }

            const utterance = new SpeechSynthesisUtterance(text);
            utterance.rate = rate;

            // 设置语音
            if (lang === 'ja' && this.selectedJPVoice) {
                utterance.voice = this.selectedJPVoice;
            } else if (lang === 'zh' && this.selectedCNVoice) {
                utterance.voice = this.selectedCNVoice;
            } else {
                utterance.lang = lang === 'ja' ? 'ja-JP' : 'zh-CN';
            }

            utterance.onend = resolve;
            utterance.onerror = reject;

            this.synth.speak(utterance);
        });
    }

    /**
     * 延迟函数
     */
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    /**
     * 更新状态
     */
    updateStatus(message) {
        if (this.onStatusChange) {
            this.onStatusChange(message);
        }
    }

    /**
     * 获取可用的日语语音列表
     */
    getJPVoices() {
        return this.jpVoices || [];
    }

    /**
     * 获取可用的中文语音列表
     */
    getCNVoices() {
        return this.cnVoices || [];
    }
}

// 导出语音播放器
window.VoicePlayer = VoicePlayer;
