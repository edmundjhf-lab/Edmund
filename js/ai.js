// ==================== AI生成模块 ====================
// 模拟AI生成场景化的日语句子

class AIGenerator {
    constructor() {
        this.data = window.AppData;
    }

    /**
     * 根据场景生成100句N5级别的日语句子
     * @param {string} scenario - 用户输入的场景描述
     * @returns {Promise<Array>} - 返回句子数组
     */
    async generateSentences(scenario) {
        // 模拟API延迟
        await this.delay(1500);

        const sentences = [];
        const targetCount = 100;

        // 检测场景关键词
        const keywords = this.detectKeywords(scenario);

        // 如果匹配到预设场景,使用模板
        let baseTemplates = [];
        for (const keyword of keywords) {
            if (this.data.scenarioTemplates[keyword]) {
                baseTemplates = [...baseTemplates, ...this.data.scenarioTemplates[keyword]];
            }
        }

        // 如果没有匹配到模板,使用通用模板
        if (baseTemplates.length === 0) {
            baseTemplates = this.generateGenericTemplates(scenario);
        }

        // 生成100句(通过变化和组合)
        let index = 0;
        while (sentences.length < targetCount) {
            if (index < baseTemplates.length) {
                // 使用基础模板
                sentences.push({
                    id: sentences.length + 1,
                    jp: baseTemplates[index].jp,
                    cn: baseTemplates[index].cn,
                    inStudy: false
                });
            } else {
                // 生成变体句子
                const variant = this.generateVariant(scenario, sentences.length + 1);
                sentences.push(variant);
            }
            index++;
        }

        return sentences;
    }

    /**
     * 检测场景关键词
     */
    detectKeywords(scenario) {
        const keywords = [];
        const keywordMap = {
            '房东': ['房东', '房子', '租房', '不动产'],
            '女孩': ['女孩', '搭讪', '聊天', '约会'],
            '便利店': ['便利店', '购物', 'コンビニ', '买东西']
        };

        for (const [key, terms] of Object.entries(keywordMap)) {
            if (terms.some(term => scenario.includes(term))) {
                keywords.push(key);
            }
        }

        return keywords;
    }

    /**
     * 生成通用模板
     */
    generateGenericTemplates(scenario) {
        const templates = [
            { jp: 'すみません。', cn: '不好意思。' },
            { jp: 'お願いします。', cn: '拜托了。' },
            { jp: 'ありがとうございます。', cn: '非常感谢。' },
            { jp: 'わかりました。', cn: '我明白了。' },
            { jp: 'ちょっと待ってください。', cn: '请稍等一下。' },
            { jp: 'もう一度お願いします。', cn: '请再说一遍。' },
            { jp: 'ゆっくり話してください。', cn: '请慢慢说。' },
            { jp: 'これは何ですか。', cn: '这是什么?' },
            { jp: 'いくらですか。', cn: '多少钱?' },
            { jp: 'どこですか。', cn: '在哪里?' }
        ];
        return templates;
    }

    /**
     * 生成变体句子
     */
    generateVariant(scenario, index) {
        const { n5Vocabulary } = this.data;

        // 随机选择句型
        const patterns = [
            // 问候类
            () => ({
                jp: n5Vocabulary.greetings[index % n5Vocabulary.greetings.length] + '。',
                cn: this.translateGreeting(n5Vocabulary.greetings[index % n5Vocabulary.greetings.length])
            }),
            // 礼貌用语
            () => ({
                jp: n5Vocabulary.polite[index % n5Vocabulary.polite.length] + '。',
                cn: this.translatePolite(n5Vocabulary.polite[index % n5Vocabulary.polite.length])
            }),
            // 动作句
            () => {
                const verb = n5Vocabulary.verbs[index % n5Vocabulary.verbs.length];
                return {
                    jp: `${verb}。`,
                    cn: this.translateVerb(verb)
                };
            },
            // 地点句
            () => {
                const place = n5Vocabulary.places[index % n5Vocabulary.places.length];
                const verb = n5Vocabulary.verbs[index % n5Vocabulary.verbs.length];
                return {
                    jp: `${place}に${verb}。`,
                    cn: `去${this.translatePlace(place)}${this.translateVerb(verb, true)}`
                };
            },
            // 描述句
            () => {
                const adj = n5Vocabulary.adjectives[index % n5Vocabulary.adjectives.length];
                return {
                    jp: `これは${adj}です。`,
                    cn: `这个${this.translateAdjective(adj)}。`
                };
            }
        ];

        const selectedPattern = patterns[index % patterns.length];
        const result = selectedPattern();

        return {
            id: index,
            jp: result.jp,
            cn: result.cn,
            inStudy: false
        };
    }

    // ==================== 简单翻译辅助函数 ====================
    translateGreeting(jp) {
        const map = {
            'おはようございます': '早上好',
            'こんにちは': '你好',
            'こんばんは': '晚上好',
            'さようなら': '再见',
            'おやすみなさい': '晚安'
        };
        return map[jp] || jp;
    }

    translatePolite(jp) {
        const map = {
            'ありがとうございます': '非常感谢',
            'すみません': '不好意思',
            'ごめんなさい': '对不起',
            'お願いします': '拜托了',
            'どうぞ': '请'
        };
        return map[jp] || jp;
    }

    translateVerb(jp, simple = false) {
        const map = {
            '行きます': simple ? '' : '去',
            '来ます': simple ? '' : '来',
            '食べます': simple ? '吃饭' : '吃',
            '飲みます': simple ? '喝' : '喝',
            '見ます': simple ? '看' : '看',
            '聞きます': simple ? '听' : '听',
            '話します': simple ? '说话' : '说',
            '読みます': simple ? '读' : '读',
            '書きます': simple ? '写' : '写'
        };
        return map[jp] || jp;
    }

    translatePlace(jp) {
        const map = {
            '駅': '车站',
            '学校': '学校',
            '会社': '公司',
            'レストラン': '餐厅',
            'コンビニ': '便利店',
            '病院': '医院',
            '銀行': '银行',
            '公園': '公园'
        };
        return map[jp] || jp;
    }

    translateAdjective(jp) {
        const map = {
            '大きい': '很大',
            '小さい': '很小',
            '新しい': '很新',
            '古い': '很旧',
            '良い': '很好',
            '悪い': '很差',
            '高い': '很贵',
            '安い': '很便宜'
        };
        return map[jp] || jp;
    }

    /**
     * 延迟函数
     */
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// 导出AI生成器
window.AIGenerator = AIGenerator;
