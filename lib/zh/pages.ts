import type {Section} from './content.ts';
import {zhUpdated} from './content.ts';
import {analyticsEnabled, repoUrl} from '../site.ts';

export type ZhStaticPage = {
  title: string;
  description: string;
  answer: string;
  updated: string;
  sections: Section[];
};

/**
 * 中文版的信任与政策页面。和英文版一一对应，事实保持一致。
 */
export const zhStaticPages: Record<string, ZhStaticPage> = {
  about: {
    title: '关于 HackerTube Wiki 中文站',
    description:
      'HackerTube Wiki 中文站由谁维护、覆盖什么、刻意不写什么，以及费用与独立性说明。',
    answer:
      'HackerTube Wiki 中文站是一份独立编辑的 HackerTube 指南。它由一个小团队撰写，只靠自己的托管成本维持，不与任何一方存在关联。',
    updated: zhUpdated,
    sections: [
      {
        title: '这个站点是什么',
        text: [
          'HackerTube Wiki 是关于一手来源的二手资料。一手来源是 hackertube.org 上的 HackerTube 项目——Andrej Karpathy 促成它诞生。本 wiki 解释这个项目是什么、怎么运作，以及和 YouTube 有什么区别。',
          '这里的每一篇指南都是写给「听说过 HackerTube、想判断它值不值得花时间」的人。我们不镜像官方站点，不托管视频，也不提供任何服务。',
        ],
      },
      {
        title: '这个站点不是什么',
        text: [
          'HackerTube Wiki 与 Andrej Karpathy、HackerTube、YouTube、Google、Anthropic、Hacker News 和 Y Combinator 均无关联，也未获其背书或授权运营。HackerTube 与 Hacker News 这两个名称归各自所有者所有，本站仅以描述性方式指代这些公开项目。',
          '我们也不是官方网站。真正的项目在 hackertube.org，我们写的所有内容都是为把你引到那里。',
        ],
      },
      {
        title: '费用从哪里来',
        text: [
          '本站免费阅读，没有广告、没有付费排名、没有返利链接。运行成本仅限于静态托管与域名注册，由编辑团队自行承担。',
          '如果这一模式将来发生变化，会在变化发生之前先在本页披露，而不是事后解释。',
        ],
      },
      {
        title: '内容是怎么生产的',
        text: [
          '所有指南都依据项目自己公开发布的材料撰写：About 页面、公开界面，以及随开放数据集提供的文档。截图取自真实界面并标注拍摄时间。',
          '完整的取材规则写在编辑方针页面上，包括我们拒绝作出的论断，以及官方站点发生变化时如何处理。',
        ],
      },
      {
        title: '更正',
        text: [
          '错误会被更正，更正历史记录在编辑方针页面上，而不是悄悄改掉。站内引用的目录数字都是带日期的快照——官方计数器会随归档重建而变化。',
        ],
      },
    ],
  },
  'editorial-policy': {
    title: '编辑方针',
    description:
      '本站每一条论断如何取材与标注日期、我们刻意不声称什么，以及如何报告错误或申请更正。',
    answer:
      '这里的每一条论断都能追溯到一手来源并标注日期。官方项目没有公布的信息，我们直接说明，而不是自行补全。',
    updated: '2026-12-17',
    sections: [
      {
        title: '取材规则',
        text: [
          '我们优先使用一手来源：官方 About 页面、公开界面、公开数据集及其随附文档。若只能找到二手记录，我们会指明来源并给出链接。',
          '站内引用的数字都带读取日期。目录计数来自官方公开统计接口，读取于 2026-12-14；其背后的数据集生成于 2026-10-31。',
        ],
      },
      {
        title: '我们刻意不作的论断',
        text: [
          '我们不复述也不重建未公开的提示词，不声称接触过项目的源代码、数据库、提示词或部署结构，不断言开发时长，也不把构建速度当作 AI 辅助工程的基准。',
          '我们同样不断言「永久免费」这一承诺，也不声称官方界面里没有出现过的功能。',
        ],
      },
      {
        title: '独立性',
        text: [
          '站内所有推荐都是独立编辑分析，与项目自己的公开说法明确分开。引用官方说法时我们会说明出处，加入自己的工程判断时也会标注。',
        ],
      },
      {
        title: '如何报告错误',
        text: [
          '如果某个页面写了错误或已经过时的内容，请告诉我们。最快的方式是在公开仓库 github.com/haoyg/hackertubewiki 里开一个 issue；同一个地址也用于申请更正、补充你发现我们漏掉的来源，或就某条论断提问。',
        ],
        link: {
          label: '在 GitHub 上开一个 issue',
          href: repoUrl + '/issues/new',
        },
      },
    ],
  },
  privacy: {
    title: '隐私说明',
    description: analyticsEnabled
      ? 'HackerTube Wiki 没有账号、没有 Cookie、没有广告。这里说明阅读本站时到底会产生什么数据，包括本站使用的匿名聚合流量统计。'
      : 'HackerTube Wiki 没有账号、没有 Cookie、没有广告、没有第三方统计脚本，这里说明阅读本站时到底会产生什么数据。',
    answer: analyticsEnabled
      ? '没有账号、没有 Cookie、没有广告、没有跨站追踪。本站用一个不带 Cookie 的信标做匿名聚合统计，阅读本站不会为你建立任何画像。'
      : '没有账号、没有 Cookie、没有广告、没有第三方统计脚本、没有跨站追踪。阅读本站不会为你建立任何画像。',
    updated: zhUpdated,
    sections: [
      {
        title: '我们收集什么',
        text: [
          analyticsEnabled
            ? '不收集任何能识别你身份的信息。我们不设置追踪 Cookie、不嵌入广告追踪器，也不会根据你的阅读行为建立受众。唯一的统计是匿名聚合的、且不带 Cookie，单独写在下面一节。'
            : '不收集任何能识别你身份的信息。我们不运行统计脚本、不设置追踪 Cookie、不嵌入第三方追踪器，也不会根据你的阅读行为建立受众。',
          '页面是纯 HTML 与 CSS 静态文件，没有登录、没有订阅表单、没有评论系统。',
        ],
      },
      {
        title: '谁在提供文件',
        text: [
          '站点以静态资源的形式托管在 Cloudflare Pages 上。和任何网络托管商一样，Cloudflare 会处理 IP 地址、User Agent 等请求信息，用于分发文件并执行滥用与安全防护。我们不用这些日志建立受众、分析读者或投放广告，也不会出售或分享它们。',
          '指南中出现的官方项目图片是随站点保存的本地副本。我们不嵌入追踪器，也不加载第三方脚本或字体。',
        ],
      },
      ...(analyticsEnabled
        ? [
            {
              title: '匿名聚合流量统计',
              text: [
                '本站用 Cloudflare Web Analytics 统计访问量——也就是提供本站文件托管的同一家公司的测量服务。它不设置 Cookie、不建立画像，也不会跨站跟踪你。它记录的只有页面路径、来源站点和请求来自哪个国家，IP 地址会被截断。',
                '这些数据在 Cloudflare 侧以聚合形式保留约一年。我们只用它们来看哪些页面被阅读、中文版到底有没有被访问到，以及站点是否稳定可用。',
              ],
            },
          ]
        : []),
      {
        title: '外部链接',
        text: [
          '指南会链接到官方项目、YouTube 的视频页面以及 Hacker News 的原始讨论。一旦你点开这些链接，那家站点会适用它自己的隐私政策，我们既不控制也看不到。',
        ],
      },
      {
        title: '你的控制权',
        text: [
          '因为本来就没有需要退出的东西，大多数隐私设置无需你做任何操作。如果你希望在看官方项目时也不被识别，请注意：HackerTube 把点赞、Watch later 与 History 只存在你的浏览器里，视频通过 YouTube 的隐私增强嵌入播放。',
        ],
      },
    ],
  },
  contact: {
    title: '联系我们',
    description: '如何联系 HackerTube Wiki 编辑部：报告错误、申请更正、推荐主题，或就某条论断提问。',
    answer:
      '更正、来源推荐与选题建议都走同一个公开地址：存放本站的那个仓库的 issue 区。我们所有内容都在公开仓库里维护，也会回复指出问题的人。',
    updated: '2026-12-17',
    sections: [
      {
        title: '报告错误或申请更正',
        text: [
          '在公开仓库 github.com/haoyg/hackertubewiki 里开一个 issue 即可。附上页面地址和有争议的那句话，就足够开始。如果某条论断是因为官方项目变化而过时，请告诉我们它现在是什么样子，我们会标注更新日期。',
        ],
        link: {
          label: '在 GitHub 上开一个 issue',
          href: repoUrl + '/issues/new',
        },
      },
      {
        title: '推荐主题或来源',
        text: [
          '如果你知道某个 Hacker News 讨论、某场演讲或某份数据集应该出现在某篇指南里，请告诉我们。越早的来源尤其有价值——项目所依赖的归档覆盖 2007 到 2026 年。',
        ],
      },
      {
        title: '我们帮不上什么',
        text: [
          '我们不运营官方项目、不托管任何视频，也不为 HackerTube 服务本身提供账号、API key 或技术支持。关于产品本身的问题，项目自己会回答。',
          '我们也不接收需要由他人代为做事实核查的匿名投稿材料。',
        ],
      },
      {
        title: '简短版本',
        text: [
          '所有内容都在公开仓库中开放维护，更正和补充都欢迎提 issue。官方项目、它的数据集与文档在站内各处都有链接。',
        ],
        link: {
          label: '查看代码仓库',
          href: repoUrl,
        },
      },
    ],
  },
};

export const zhStaticPageLinks = Object.entries(zhStaticPages).map(([slug, page]) => ({slug, page}));
