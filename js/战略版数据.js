// ==================== 战略版数据模块 ====================
// 预设高频场景库 + N5词汇

// 热门场景库
const hotScenarios = [
    {
        id: 'house-viewing',
        icon: '🏠',
        title: '看房引导',
        badge: '最常用',
        sentences: 10,
        time: '15分钟',
        difficulty: 'N5',
        description: '带客户看房时的标准话术',
        category: 'work',
        tips: [
            '进门前要先敲门说"失礼します"',
            '介绍房间时要用"こちら"指示',
            '强调优点时可以说"とても便利です"',
            '回答问题要清晰礼貌'
        ],
        sentences_data: [
            { jp: 'こんにちは。本日は内見ですね。よろしくお願いいたします。', cn: '您好,今天是来看房对吧,请多关照。', context: '开场问候' },
            { jp: 'まず玄関からご案内します。こちらです。', cn: '先从玄关开始带您看,这边请。', context: '引导参观' },
            { jp: '靴はここで脱いでください。スリッパをお使いください。', cn: '鞋请在这里脱,请穿拖鞋。', context: '进门礼仪' },
            { jp: '駅から徒歩5分です。とても便利です。', cn: '从车站步行5分钟,非常方便。', context: '介绍交通' },
            { jp: 'こちらがリビングです。南向きで日当たりが良いです。', cn: '这里是客厅,朝南采光很好。', context: '介绍房间' },
            { jp: '家賃は8万円で、管理費は3千円です。', cn: '房租8万日元,管理费3000日元。', context: '说明费用' },
            { jp: '礼金は1ヶ月分、敷金は1ヶ月分です。', cn: '礼金一个月,押金一个月。', context: '说明押金' },
            { jp: 'ご質問はございますか。', cn: '您有什么问题吗?', context: '询问疑问' },
            { jp: '気に入っていただけましたか。', cn: '您还满意吗?', context: '确认意向' },
            { jp: 'ご検討ください。またご連絡をお待ちしております。', cn: '请您考虑一下,期待您的联系。', context: '结束语' }
        ]
    },
    {
        id: 'price-negotiation',
        icon: '💰',
        title: '价格谈判',
        badge: '高频',
        sentences: 15,
        time: '20分钟',
        difficulty: 'N5',
        description: '与客户讨论价格和优惠',
        category: 'work',
        tips: [
            '先说明标准价格',
            '强调性价比',
            '适当提供优惠方案',
            '保持专业和礼貌'
        ],
        sentences_data: [
            { jp: '家賃についてご説明します。', cn: '关于房租我来说明一下。', context: '开始说明' },
            { jp: '相場より少しお安くなっております。', cn: '比市场价稍微便宜一些。', context: '强调优势' },
            { jp: '初期費用は合計で約25万円です。', cn: '初期费用合计约25万日元。', context: '说明总额' },
            { jp: 'キャンペーン中で、礼金が半額になります。', cn: '现在活动期间,礼金半价。', context: '优惠信息' },
            { jp: '2年契約でお願いしております。', cn: '我们希望签2年合同。', context: '合同期限' },
            { jp: 'ご予算はおいくらですか。', cn: '您的预算是多少?', context: '询问预算' },
            { jp: '少しご相談できるかもしれません。', cn: '可能可以稍微商量一下。', context: '表示灵活' },
            { jp: '大家さんに確認してみます。', cn: '我向房东确认一下。', context: '请示房东' },
            { jp: 'できるだけご希望に添えるよう努力します。', cn: '我会尽量满足您的要求。', context: '表示诚意' },
            { jp: '今月中にご契約いただければ、特典があります。', cn: '如果本月内签约,有特别优惠。', context: '促成交易' },
            { jp: 'お支払い方法は銀行振込でお願いします。', cn: '支付方式请用银行转账。', context: '支付说明' },
            { jp: '初回は現金でお願いすることもあります。', cn: '首次可能需要现金支付。', context: '特殊说明' },
            { jp: 'クレジットカードは使えません。', cn: '不能使用信用卡。', context: '支付限制' },
            { jp: 'ご納得いただけましたか。', cn: '您满意吗?', context: '确认满意度' },
            { jp: 'では、契約手続きに進みましょう。', cn: '那么,我们进入签约手续吧。', context: '推进流程' }
        ]
    },
    {
        id: 'convenience-store',
        icon: '🏪',
        title: '便利店购物',
        badge: '日常',
        sentences: 8,
        time: '10分钟',
        difficulty: 'N5',
        description: '在便利店购物的常用对话',
        category: 'life',
        tips: [
            '进店时店员会说"いらっしゃいませ"',
            '结账时说"お願いします"',
            '需要袋子说"袋をください"',
            '付款后说"ありがとうございます"'
        ],
        sentences_data: [
            { jp: 'いらっしゃいませ。', cn: '欢迎光临。', context: '店员问候' },
            { jp: 'これをください。', cn: '请给我这个。', context: '购买商品' },
            { jp: 'お弁当を温めますか。', cn: '便当要加热吗?', context: '询问加热' },
            { jp: 'はい、お願いします。', cn: '是的,麻烦了。', context: '确认加热' },
            { jp: 'レジ袋は必要ですか。', cn: '需要塑料袋吗?', context: '询问袋子' },
            { jp: 'はい、ください。', cn: '是的,请给我。', context: '需要袋子' },
            { jp: '全部で580円です。', cn: '一共580日元。', context: '告知金额' },
            { jp: 'ありがとうございました。', cn: '谢谢惠顾。', context: '结束语' }
        ]
    },
    {
        id: 'restaurant',
        icon: '🍜',
        title: '餐厅点餐',
        badge: '实用',
        sentences: 12,
        time: '18分钟',
        difficulty: 'N5',
        description: '在餐厅点餐的完整流程',
        category: 'life',
        tips: [
            '进店说"すみません"',
            '点餐说"これをください"',
            '不确定时说"おすすめは何ですか"',
            '结账说"お会計お願いします"'
        ],
        sentences_data: [
            { jp: 'いらっしゃいませ。何名様ですか。', cn: '欢迎光临,几位?', context: '询问人数' },
            { jp: '一人です。', cn: '一个人。', context: '回答人数' },
            { jp: 'こちらへどうぞ。', cn: '这边请。', context: '引导入座' },
            { jp: 'メニューをどうぞ。', cn: '这是菜单。', context: '递菜单' },
            { jp: 'おすすめは何ですか。', cn: '推荐什么?', context: '询问推荐' },
            { jp: 'ラーメンが人気です。', cn: '拉面很受欢迎。', context: '推荐菜品' },
            { jp: 'では、ラーメンをください。', cn: '那么,请给我拉面。', context: '点餐' },
            { jp: '大盛りにしますか。', cn: '要大份吗?', context: '询问份量' },
            { jp: '普通でお願いします。', cn: '普通份就好。', context: '确认份量' },
            { jp: 'お飲み物は何にしますか。', cn: '饮料要什么?', context: '询问饮料' },
            { jp: 'お水をください。', cn: '请给我水。', context: '要水' },
            { jp: 'お会計お願いします。', cn: '请结账。', context: '要求结账' }
        ]
    },
    {
        id: 'asking-directions',
        icon: '🗺️',
        title: '问路导航',
        badge: '必备',
        sentences: 6,
        time: '8分钟',
        difficulty: 'N5',
        description: '迷路时问路的基本对话',
        category: 'life',
        tips: [
            '先说"すみません"引起注意',
            '清楚说出目的地',
            '听不懂时说"もう一度お願いします"',
            '最后说"ありがとうございます"'
        ],
        sentences_data: [
            { jp: 'すみません。駅はどこですか。', cn: '不好意思,车站在哪里?', context: '询问位置' },
            { jp: 'まっすぐ行って、右に曲がってください。', cn: '直走然后右转。', context: '指路' },
            { jp: 'どのくらいかかりますか。', cn: '要多久?', context: '询问时间' },
            { jp: '歩いて10分ぐらいです。', cn: '步行大约10分钟。', context: '回答时间' },
            { jp: 'ありがとうございます。', cn: '谢谢您。', context: '表示感谢' },
            { jp: 'どういたしまして。', cn: '不客气。', context: '回应感谢' }
        ]
    },
    {
        id: 'first-meeting',
        icon: '👋',
        title: '初次见面',
        badge: '基础',
        sentences: 8,
        time: '12分钟',
        difficulty: 'N5',
        description: '初次见面的自我介绍',
        category: 'social',
        tips: [
            '先说"はじめまして"',
            '清楚说出自己的名字',
            '说明自己的工作或身份',
            '最后说"よろしくお願いします"'
        ],
        sentences_data: [
            { jp: 'はじめまして。', cn: '初次见面。', context: '开场' },
            { jp: '南洋起点のエドモンドと申します。', cn: '我是南洋起点的Edmond。', context: '自我介绍' },
            { jp: '不動産の営業をしております。', cn: '我从事不动产销售工作。', context: '介绍工作' },
            { jp: 'どうぞよろしくお願いいたします。', cn: '请多多关照。', context: '礼貌用语' },
            { jp: 'お名前は何ですか。', cn: '请问您叫什么名字?', context: '询问姓名' },
            { jp: 'お仕事は何をされていますか。', cn: '您从事什么工作?', context: '询问工作' },
            { jp: 'どちらからいらっしゃいましたか。', cn: '您从哪里来?', context: '询问来处' },
            { jp: 'こちらこそ、よろしくお願いします。', cn: '我才要请您多多关照。', context: '回应' }
        ]
    }
];

// 我的场景库(用户自定义场景)
const myScenarios = [
    {
        id: 'my-house-viewing',
        title: '看房引导',
        sentences: 10,
        lastUsed: '今天',
        mastery: 85
    },
    {
        id: 'my-price-talk',
        title: '价格谈判',
        sentences: 15,
        lastUsed: '昨天',
        mastery: 70
    },
    {
        id: 'my-contract',
        title: '合同签约',
        sentences: 20,
        lastUsed: '3天前',
        mastery: 60
    }
];

// N5基础词汇库
const n5Vocabulary = {
    greetings: [
        { jp: 'おはようございます', cn: '早上好', romaji: 'ohayou gozaimasu' },
        { jp: 'こんにちは', cn: '你好', romaji: 'konnichiwa' },
        { jp: 'こんばんは', cn: '晚上好', romaji: 'konbanwa' },
        { jp: 'さようなら', cn: '再见', romaji: 'sayounara' },
        { jp: 'おやすみなさい', cn: '晚安', romaji: 'oyasuminasai' }
    ],
    polite: [
        { jp: 'ありがとうございます', cn: '非常感谢', romaji: 'arigatou gozaimasu' },
        { jp: 'すみません', cn: '不好意思', romaji: 'sumimasen' },
        { jp: 'ごめんなさい', cn: '对不起', romaji: 'gomennasai' },
        { jp: 'お願いします', cn: '拜托了', romaji: 'onegaishimasu' },
        { jp: 'どうぞ', cn: '请', romaji: 'douzo' }
    ],
    numbers: [
        { jp: '一', cn: '一', romaji: 'ichi' },
        { jp: '二', cn: '二', romaji: 'ni' },
        { jp: '三', cn: '三', romaji: 'san' },
        { jp: '四', cn: '四', romaji: 'yon/shi' },
        { jp: '五', cn: '五', romaji: 'go' },
        { jp: '六', cn: '六', romaji: 'roku' },
        { jp: '七', cn: '七', romaji: 'nana/shichi' },
        { jp: '八', cn: '八', romaji: 'hachi' },
        { jp: '九', cn: '九', romaji: 'kyuu' },
        { jp: '十', cn: '十', romaji: 'juu' }
    ]
};

// 学习时间估算函数
function estimateTime(sentenceCount) {
    // 每句话平均1.5分钟学习时间
    const minutes = Math.ceil(sentenceCount * 1.5);
    return `${minutes}分钟`;
}

// 难度评估函数
function assessDifficulty(sentences) {
    // 简单的难度评估:基于句子长度和复杂度
    const avgLength = sentences.reduce((sum, s) => sum + s.jp.length, 0) / sentences.length;
    if (avgLength < 15) return 'N5';
    if (avgLength < 25) return 'N4';
    return 'N3';
}

// 导出数据
window.StrategicData = {
    hotScenarios,
    myScenarios,
    n5Vocabulary,
    estimateTime,
    assessDifficulty
};
