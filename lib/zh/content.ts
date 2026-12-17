/**
 * 简体中文版核心内容。
 *
 * 数字与事实全部来自 lib/content.ts 中的英文原文，以及官方项目公开的统计接口
 * （https://hackertube.org/api/stats，读取于 2026-12-14）与导出清单
 * （https://hackertube.org/api/export，数据集生成于 2026-10-31）。
 * 归档会定期重建，因此这些数字始终标注读取日期。
 */
export const zhUpdated = '2026-12-14';
/** 与英文版同一页：改写后写明官网地址，因此单独记日期。 */
export const zhOverviewUpdated = '2026-12-16';
export const zhPublished = '2026-11-03';

const stats = {
  videos: '6,454',
  comments: '39,834',
  recommenders: '15,041',
  firstYear: 2007,
  lastYear: 2026,
  areas: 16,
  categories: 150,
  readOn: '2026-12-14',
  exportGenerated: '2026-10-31',
};

/** 与英文版 lib/content.ts 的 Section 一致：`link` 是这一节唯一可点击的东西。 */
export type Section = {
  title: string;
  text: string[];
  link?: {label: string; href: string};
};
export type Fact = {label: string; value: string};
export type Article = {
  title: string;
  description: string;
  intro: string;
  answer: string;
  facts: Fact[];
  published: string;
  updated: string;
  sections: Section[];
};

export const articles: Record<string, Article> = {
  'what-is-hackertube': {
    title: 'HackerTube 是什么：一个由社区推荐驱动的视频站',
    description:
      'HackerTube 官网为 hackertube.org：由 Hacker News 评论推荐驱动的视频发现站点，收录 6,454 个视频、39,834 条带标注的评论，覆盖 2007–2026 年，按 16 个领域的 150 个主题分类整理。',
    answer: `HackerTube 的官方地址是 https://hackertube.org/，它是一个视频发现站点，收录的是 Hacker News 评论者反复推荐的 YouTube 视频。截至 ${stats.readOn}，它已索引 ${stats.videos} 个视频和 ${stats.comments} 条带标注的 Hacker News 评论，覆盖 ${stats.firstYear}–${stats.lastYear} 年，并归入 ${stats.areas} 个领域下的 ${stats.categories} 个主题分类。每个视频页面都会显示原始讨论。你现在读到的 hackertube.wiki 是这份独立指南，不是官方网站。`,
    facts: [
      {label: '收录视频', value: stats.videos},
      {label: '读取的 HN 评论', value: stats.comments},
      {label: '推荐者人数', value: stats.recommenders},
      {label: '主题分类', value: `${stats.areas} 个领域下 ${stats.categories} 个`},
      {label: '覆盖年份', value: `${stats.firstYear}–${stats.lastYear}`},
      {label: '使用成本', value: '免费，无需账号'},
    ],
    published: zhPublished,
    updated: zhOverviewUpdated,
    intro:
      'HackerTube 是一个与 Andrej Karpathy 相关的视频发现项目。它的核心思路是：通过 Hacker News 上分享的推荐来寻找视频，而不是先打开一个通用信息流。',
    sections: [
      {
        title: '核心思路：以社区推荐作为起点',
        text: [
          '技术讨论里的一个链接通常带着上下文：有人认为这个视频能解释某个问题或某个想法。HackerTube 把这类发现搬进一个专门的浏览界面。它的起点和「搜索整个 YouTube 目录」完全不同。',
          '反复出现的推荐可以是一个有用的信号，但它不是准确性的保证。一份广为流传的解释同样可能已经过时、并不完整，或者不适合你当前的水平。使用前请确认讲者、发布时间以及配套材料。',
        ],
      },
      {
        title: 'Andrej Karpathy 与项目背景',
        text: [
          '官方 About 页面把项目的发起归功于 Andrej Karpathy（@karpathy），并把数据管线、搜索、推荐系统与网站的建设归功于在 Claude Code 中工作的 Claude Opus 5.5。',
          '同一页面也写明了筛选规则：只有当至少 3 位不同的人、在至少 3 个不同月份里带着真实评论链接过它时，一个视频才会入选。官方 About 页面给出的存续目录规模约为 7,000 个视频，而实时计数器在 ' + stats.readOn + ' 读到 ' + stats.videos + ' 个。归档重建时数字会变动。',
        ],
      },
      {
        title: '它有什么用',
        text: [
          '当你想换一种起点去找技术演讲和讲解时，HackerTube 值得一试。它能把你原本不会想到去搜的内容介绍给你。在真正依赖某个视频之前，请沿着推荐回到原始出处核实。',
          '它是一层发现界面，不是独立的视频托管服务。视频本身仍然在 YouTube 上，YouTube 的更大目录依然重要。HackerTube Wiki 是一个独立的编辑型网站，两者都不由本项目运营。',
        ],
      },
      {
        title: '谁适合试试',
        text: [
          '开发者、对技术有好奇心的读者，以及想找较长篇幅讲解的人，可能会觉得其中的社区上下文有用。如果你需要指定某个创作者、确切的标题，或者偏娱乐的宽泛目录，直接在 YouTube 上搜索可能是更合适的第一步。',
        ],
      },
    ],
  },
  'how-to-use-hackertube': {
    title: 'HackerTube 怎么用：搜索、分类与播放列表',
    description:
      'HackerTube 使用指南：语义搜索、主题分类、由 Claude 整理的播放列表、键盘快捷键、浏览器本地的「稍后观看」，以及开放数据集在哪里下载。',
    answer:
      '打开 hackertube.org，从主题分类开始浏览，或从由 Claude 整理的播放列表进入；搜索时用主题词而不是完整标题，并在投入时间之前先看视频页上的 Hacker News 讨论。按 ? 可查看全部快捷键。',
    facts: [
      {label: '搜索方式', value: '语义搜索，按主题而非关键词'},
      {label: '快捷键', value: '/ 搜索 · j / k 移动 · ? 帮助'},
      {label: '账号', value: '无需账号，点赞只存在浏览器'},
      {label: '播放列表', value: '由 Claude 整理'},
      {label: '视频页', value: '展示真实的 HN 评论'},
      {label: '收录视频', value: stats.videos},
    ],
    published: zhPublished,
    updated: zhUpdated,
    intro:
      '从官方网站开始，挑一个你真正想弄懂的主题，在投入时间之前先评估原始视频。用分类、播放列表、搜索和原始评论，把一个有意思的主题变成一次有用的观看。',
    sections: [
      {
        title: '1. 打开官方网站',
        text: [
          '通过本站给出的官方链接访问 https://hackertube.org/，并在交互之前先确认地址栏。你现在读的这是一份位于 hackertube.wiki 的独立指南。',
          '本站审阅了公开发布的界面和官方 About 页面。打开「Categories」浏览主题，或打开「Playlists」查看有序的精选列表。搜索框接受主题类查询，官方说明称其为语义匹配，而不是只匹配精确关键词。',
        ],
      },
      {
        title: '2. 带着问题去浏览',
        text: [
          '先想清楚一个具体问题，比如「数据库索引是怎么工作的」，而不是试图什么都看一遍。到实时界面的主题和视频列表中寻找匹配项。',
          '用「Categories」按主题浏览，用「Filters」控件收窄结果。在视频页上读 Hacker News 评论，并通过其中的讨论链接获取上下文。About 页面记录了 Like、Watch later 和 History 三个功能；点赞会影响首页信息流，这些偏好保存在你的浏览器里。',
        ],
      },
      {
        title: '搜索并收窄结果',
        text: [
          '在搜索框中输入一个主题。官方 About 页面把搜索描述为语义匹配，因此即使没有完全一致的标题，也能找到相关内容。第一次尝试时，请用一个具体主题，而不是宽泛的请求。',
          '打开「Filters」查看可用选项。已发布的界面包含时长区间和排序方式，例如「Recently recommended」（最近被推荐）和「Upload date」（上传时间）。用时长匹配你有的时间，用时间筛选在意资料新鲜度的内容。',
        ],
      },
      {
        title: '3. 评估候选视频',
        text: [
          '读标题并确认原始创作者。判断你需要的是入门介绍、动手演示，还是更深入的技术演讲。对于涉及软件版本和实践规范的话题，请检查发布时间。',
          '推荐能帮你发现内容，但不能为内容背书。对于打算直接采用的技术结论，请把讲解与当下的官方文档或它引用的研究对照阅读。',
        ],
      },
      {
        title: '4. 回到原始出处继续',
        text: [
          '在站内提供源链接时使用它，或者按标题和创作者在 YouTube 上找到原始视频。原始页面通常提供简介、勘误、字幕以及配套材料的链接。',
          '如果某个视频无法播放，可能是已被删除或被其发布方限制。换一个推荐就好，不要指望这份指南能恢复访问权限。',
        ],
      },
      {
        title: '保存一份清单，之后回看',
        text: [
          '用「Watch later」把视频留给下一次观看。需要它影响首页推荐时就点 Like，用「History」回看打开过的条目。',
          'About 页面说明这些偏好保存在当前浏览器中，不需要账号。不要指望它们跟随你换到另一台浏览器或设备；清除站点数据可能会删掉你保存的清单。在官方网站按 ? 可以看到它的键盘快捷键。',
        ],
      },
      {
        title: '让发现变成有意识的行为',
        text: [
          '简单记下你学到的东西，以及一个待追问的问题。面对陌生主题时，先试听开头的讲解，再决定是否投入一整段长视频。',
          '需要确切标题和创作者频道时，直接用 YouTube；想要换一种发现起点时，回到 HackerTube。这样的分工让两者互为补充。',
        ],
      },
    ],
  },
  'hackertube-claude-code': {
    title: 'HackerTube 是如何用 Claude Code 搭建的',
    description:
      'HackerTube 由 Claude Opus 5.5 在 Claude Code 中构建：官方公开的说法覆盖数据管线、搜索、推荐与网站，本文区分已证实的信息与仍未核实的部分。',
    answer:
      'HackerTube 由在 Claude Code 中工作的 Claude Opus 5.5 构建，并由 Andrej Karpathy 促成启动。公开说明涵盖了数据管线、搜索、推荐系统和网站本身；源代码、提示词与私有基础设施从未公开。',
    facts: [
      {label: '构建模型', value: 'Claude Opus 5.5，在 Claude Code 中工作'},
      {label: '标注方式', value: 'Claude Sonnet 5.5 智能体小组'},
      {label: '项目发起', value: 'Andrej Karpathy'},
      {label: '搜索向量', value: 'bge-small，384 维'},
      {label: '公开内容', value: '官方说明与开放数据集'},
      {label: '数据集许可', value: 'ODC-By 1.0'},
    ],
    published: zhPublished,
    updated: zhUpdated,
    intro:
      'HackerTube 是 AI 辅助软件开发的一个值得研究案例。真正有价值的问题是：如何把一个聚焦的发现想法，变成一个可被检验的系统——而不是把重点放在智能体写代码有多快。',
    sections: [
      {
        title: '公开说明能支持什么',
        text: [
          '官方 About 页面把数据管线、搜索、推荐系统和网站归功于在 Claude Code 中工作的 Claude Opus 5.5，并把项目发起归功于 @karpathy。它还描述了多个智能体协同产出评论标注、视频卡片和主题归属。这是项目方自己发布的说法，而不是对开发过程的独立审计。',
          '我们不复述所谓提示词，不声称接触过源代码，也不从站点外观反推其技术框架。我们关注的是已记录的工作方式，而不是某个声称的开发时长。其个人博客在本次审阅期间无法访问。',
        ],
      },
      {
        title: '独立分析：先定义「筛选问题」',
        text: [
          '关键的产品决策在于输入信号：来自技术讨论的推荐。AI 编程工具可以帮你搭出界面，但好用的界面仍然依赖清晰的内容采集与筛选规则。',
          '如果你要做类似的项目，需要先定义：什么算一次视频引用、重复引用该如何处理、什么样的证据才算一次有用的推荐。这些是工程建议，不是对 HackerTube 私有实现的描述。',
        ],
      },
      {
        title: '独立分析：先验证数据，再做展示',
        text: [
          '一条发现管线需要检查重复 URL、失效视频、误导性标题和缺失的元数据。一张精致的卡片也可能掩盖一个已经损坏的源。小批量的人工复核样本，是尽早发现问题的实用办法。',
          '把确定性检查（例如 URL 归一化）与需要判断的环节（例如打主题标签）分开处理，并保留足够的来源信息，以便追查某个条目为何出现。这是给开发者的建议，不是声称 HackerTube 使用了某条具体管线。',
        ],
      },
      {
        title: '独立分析：智能体仍然需要验收标准',
        text: [
          '给智能体可观察的目标：源链接能够打开、空状态显示合理、界面在手机上可用、键盘用户能触达每一个操作。请对照这些目标审查结果，而不是相信一句「已完成」。',
          '把凭据排除在提示词和代码仓库之外。审查部署配置、访问权限以及自动生成的依赖项。把实现委托出去，并不等于可以停止理解自己正在部署什么。',
        ],
      },
      {
        title: '仍然未知的部分',
        text: [
          'About 页面解释了排序原则：分散在不同月份的推荐，权重高于某一瞬间的集中关注。但它并不能证明完整的源代码实现。我们没有核实其框架、数据库、部署拓扑或完整的提示词历史。',
          '可以迁移的经验是：把产品收窄、保留来源证据、测试完整体验。这些结论是我们的独立分析，不是归属于 Karpathy 的说法。',
        ],
      },
    ],
  },
  'hackertube-vs-youtube': {
    title: 'HackerTube 与 YouTube 有什么区别',
    description:
      '对比 HackerTube 与 YouTube：社区推荐驱动的发现方式，对比 YouTube 的搜索、频道与托管角色，以及各自更适合作为第一步的场景。',
    answer:
      'HackerTube 是建立在 Hacker News 推荐之上的发现层，YouTube 则是视频发布与托管的地方。用 HackerTube 找到值得看的内容，用 YouTube 观看、按创作者搜索或订阅频道。',
    facts: [
      {label: '收录规模', value: `${stats.videos} 个 HN 推荐视频`},
      {label: '发现信号', value: '分散在不同月份的推荐'},
      {label: '播放方式', value: 'YouTube 隐私增强嵌入'},
      {label: '账号', value: '两边都不需要账号'},
      {label: '数据', value: 'ODC-By 1.0 开放导出'},
      {label: '覆盖年份', value: `${stats.firstYear}–${stats.lastYear}`},
    ],
    published: zhPublished,
    updated: zhUpdated,
    intro:
      'HackerTube 与 YouTube 服务的是两件不同的事。HackerTube 提供一个聚焦的发现起点，YouTube 则是视频被发布和被找到的更大平台。',
    sections: [
      {
        title: '发现方式：社区上下文与宽泛平台',
        text: [
          'HackerTube 的出发点是 Hacker News 讨论中被推荐的视频。这比通用视频目录提供了一种更窄的编辑信号，同时也继承了这个社区的兴趣与盲区。',
          'YouTube 提供搜索、频道、订阅以及覆盖范围大得多的推荐体验。它的推荐会随观看者和场景而变化；本指南并不声称该系统存在某种固定公式。',
        ],
      },
      {
        title: '视频来源与所有权',
        text: [
          '一个发现界面不会因为引用了视频就变成视频的发布方。HackerTube 应被理解为查找视频的方式，而不是替代性的托管服务，也不会成为创作者作品的新所有者。',
          '创作者信息、简介和可用性请查阅原始视频页。一个视频被推荐，并不意味着创作者认可 HackerTube 或这份独立 wiki。',
        ],
      },
      {
        title: '该用哪一个',
        text: [
          '想通过社区推导出的信号发现技术内容时，试试 HackerTube；已经知道创作者或标题、想探索频道、或需要更宽的选择时，用 YouTube。',
          '两条路都不保证事实质量。重要结论请用一手文档和当下来源来评估。发现质量和技术正确性是两个不同的问题。',
        ],
      },
      {
        title: '本对比的边界',
        text: [
          '这是一份关于角色分工的对比，不是基准测试。我们没有测量推荐质量、隐私行为、视频可用性或播放性能，也不声称 HackerTube 去掉了广告或提供了特定的播放控件。',
        ],
      },
    ],
  },
};

export const faq: Article = {
  title: 'HackerTube 常见问题',
  description:
    '关于 HackerTube 最常被问到的问题的直接解答：它是什么、如何运作、由谁构建，以及它是不是 YouTube 的替代品。',
  answer:
    '对关于 HackerTube 最常被问到的问题给出简短、有出处的回答，每条都链接到展开讲解的详细指南。',
  facts: [
    {label: '收录视频', value: stats.videos},
    {label: '主题分类', value: `${stats.areas} 个领域下 ${stats.categories} 个`},
    {label: '筛选规则', value: '至少 3 人、至少 3 个月'},
    {label: '账号', value: '不需要'},
  ],
  published: zhPublished,
  updated: zhUpdated,
  intro:
    '关于这个项目、它的官方地址，以及如何进行技术视频发现的实用回答。每个回答都链接到一份更详细的指南。',
  sections: [],
};

export const faqs: [string, string, string][] = [
  [
    'HackerTube 是什么？',
    '一个围绕 Hacker News 讨论中被推荐视频建立起来的视频发现项目。它为查找技术内容提供了另一种起点。',
    'what-is-hackertube',
  ],
  [
    'HackerTube 是谁做的？',
    '官方 About 页面把项目发起归功于 Andrej Karpathy（@karpathy），把管线和网站的建设归功于 Claude Code。',
    'hackertube-claude-code',
  ],
  [
    'HackerTube 免费吗？',
    '公开界面无需账号即可打开，About 页面也说明没有账号体系。我们没有核实「永久免费」这一承诺。本 wiki 本身免费阅读。',
    'how-to-use-hackertube',
  ],
  [
    'HackerTube 是 YouTube 的官方替代品吗？',
    '它是一个独立的发现项目，不是 YouTube 的官方服务，也不是独立的视频托管平台。把它理解为与 YouTube 互补会更准确。',
    'hackertube-vs-youtube',
  ],
  [
    'HackerTube 是怎么找到视频的？',
    '据其 About 页面，项目会扫描 Hacker News 中的 YouTube 链接，检查重复推荐和评论意图，并按分散在不同月份的推荐来排序视频。',
    'what-is-hackertube',
  ],
  [
    '我该怎么使用 HackerTube？',
    '访问 hackertube.org，浏览可用的视频，并核对原始创作者与来源。我们的指南给出了一套实用的评估流程。',
    'how-to-use-hackertube',
  ],
  [
    'HackerTube 是用 Claude Code 构建的吗？',
    '是的。官方 About 页面把管线、搜索、推荐系统和网站归功于 Claude Code。我们的技术文章会把这套说法与独立的工程建议区分开。',
    'hackertube-claude-code',
  ],
  [
    'HackerTube 的官方网站在哪里？',
    '项目地址是 https://hackertube.org/。位于 hackertube.wiki 的 HackerTube Wiki 是一个独立的、非官方的编辑型指南。',
    'how-to-use-hackertube',
  ],
  [
    'HackerTube 有多少视频？',
    '官方统计接口在我们于 ' + stats.readOn + ' 读取时报告了 ' + stats.videos + ' 个视频和 ' + stats.comments + ' 条带标注的 Hacker News 评论。目录会定期重建，请把它当作带日期的快照看待。',
    'what-is-hackertube',
  ],
  [
    'HackerTube 有 API 或开放数据吗？',
    '有。官方项目以 ODC-By 1.0 许可发布可下载的数据集，包含视频、带标注的评论、分类体系和搜索向量。我们的使用指南说明了这个归档里有什么、没有什么。',
    'how-to-use-hackertube',
  ],
  [
    '使用 HackerTube 需要注册账号吗？',
    '不需要。这里没有账号。点赞、Watch later 和 History 都保存在你自己的浏览器里，所以清除站点数据或换设备就会丢失。',
    'how-to-use-hackertube',
  ],
  [
    'HackerTube 是 Anthropic 做的还是 Andrej Karpathy 做的？',
    '两者都有，先后接力。官方 About 页面把项目促成归功于 Andrej Karpathy，把管线、搜索、推荐系统和网站归功于在 Claude Code 中工作的 Claude Opus 5.5。',
    'hackertube-claude-code',
  ],
  [
    '有多少主题和领域？',
    '官方统计接口在 ' + stats.readOn + ' 报告了 ' + stats.areas + ' 个领域下的 ' + stats.categories + ' 个主题分类。',
    'what-is-hackertube',
  ],
  [
    '可以按主题而不是标题搜索吗？',
    '可以。官方 About 页面把搜索描述为理解主题而非精确关键词，所以一次主题查询能带出那些从未使用这些词的视频。',
    'how-to-use-hackertube',
  ],
  [
    'HackerTube 自己托管视频吗？',
    '不托管。它是一层发现界面。视频通过 YouTube 的隐私增强嵌入播放，YouTube 自身的元数据也不会在开放数据集中被再分发。',
    'hackertube-vs-youtube',
  ],
  [
    '键盘快捷键有哪些？',
    '在官方网站按 ? 可以列出全部。已有文档给出的例子是：/ 进入搜索，j 和 k 在视频之间移动。',
    'how-to-use-hackertube',
  ],
  [
    'HackerTube 有广告或付费会员吗？',
    '我们没有核实其定价模式，也不就广告或付费层级作任何断言。公开界面无需账号即可打开。',
    'how-to-use-hackertube',
  ],
  [
    'HackerTube 和 HackerBooks 以及其他仿站是一回事吗？',
    '不是。HackerTube 是 hackertube.org 上的原始项目。其他使用同一份开放数据集的网站，都是独立、无关联的再实现和目录站。',
    'hackertube-vs-youtube',
  ],
  [
    '这份 wiki 是谁写的？',
    'HackerTube Wiki 是一个独立的编辑型项目，与 Karpathy、HackerTube、YouTube、Google 或 Anthropic 均无关联。我们的编辑方针说明了每条论断的出处和日期。',
    '',
  ],
  [
    'HackerTube 有中文界面吗？',
    '没有。官方站点（hackertube.org）只发布了英文界面，官方文档也没有提到中文界面。你现在读到的中文页面是本 wiki 的独立翻译，与官方项目无关。',
    '',
  ],
  [
    '收录的视频有中文字幕吗？',
    '官方项目没有说明字幕支持情况。视频通过 YouTube 的隐私增强嵌入播放，是否提供字幕取决于 YouTube 以及视频本身，本 wiki 无法保证任何中文字幕。',
    '',
  ],
  [
    '在中国大陆能否访问 HackerTube？',
    '官方资料没有说明任何地区的网络可用性，我们也没有对中国大陆的访问情况做过测试，因此不能给出结论。需要自行判断。',
    '',
  ],
  [
    '有中文的同类站点吗？',
    '就我们了解，没有已知的中文同类站点。其他使用同一份开放数据集的网站都是独立、无关联的再实现。目前可读的中文版本是本 wiki。',
    '',
  ],
  [
    '数据集能自己下载做二次开发吗？',
    '可以。官方以 ODC-By 1.0 许可公开发布数据集，包含视频、带标注的评论、分类体系和搜索向量。下载时请遵守该许可条款，并自行验证数据质量。',
    'how-to-use-hackertube',
  ],
  [
    'HackerTube 和 Claude Code 是什么关系？',
    '官方 About 页面把数据管线、搜索、推荐系统和网站归功于在 Claude Code 中工作的 Claude Opus 5.5。Claude Code 是智能编程工具，Claude Opus 5.5 是执行开发工作的模型，两者都不是 YouTube 或 Google 的产品。',
    'hackertube-claude-code',
  ],
];
