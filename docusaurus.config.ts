import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const RELEASES = 'https://github.com/misyaguziya/VRCT-TTS/releases/latest';
const ISSUES = 'https://github.com/misyaguziya/VRCT-TTS/issues';

const config: Config = {
  title: 'Docs | VRCT-TTS',
  tagline: 'VRCT の原文や訳文を、好きな声で読み上げる Windows アプリ',
  favicon: 'img/favicon.ico',
  future: {v4: true},

  url: 'https://misyaguziya.github.io',
  baseUrl: '/VRCT-TTS-Docs/',
  organizationName: 'misyaguziya',
  projectName: 'VRCT-TTS-Docs',
  onBrokenLinks: 'throw',

  // 日本語のみ。英語を足すときは OverRec-Docs と同じく locales に 'en' を加え、i18n/en/ に訳を置く
  i18n: {defaultLocale: 'ja', locales: ['ja']},

  presets: [
    [
      'classic',
      {
        // トップページもドキュメントにする (docs/index.mdx が "/")
        docs: {routeBasePath: '/', sidebarPath: './sidebars.ts'},
        // 版ごとの変更点。新しい版は blog/ に書く
        blog: {
          showReadingTime: false,
          feedOptions: {type: ['rss', 'atom'], xslt: true},
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {customCss: './src/css/custom.css'},
      } satisfies Preset.Options,
    ],
  ],

  // 画像を押すと拡大 (スマホで画面の字を読めるように)
  plugins: ['docusaurus-plugin-image-zoom'],
  clientModules: ['./src/clientModules/openImageOnPhone.js'],

  themeConfig: {
    colorMode: {respectPrefersColorScheme: true},
    zoom: {
      selector: '.markdown img',
      background: {light: 'rgba(255, 255, 255, 0.96)', dark: 'rgba(18, 22, 21, 0.96)'},
    },
    navbar: {
      title: 'VRCT-TTS',
      logo: {alt: 'VRCT-TTS', src: 'img/icon.png'},
      items: [
        {to: '/blog', label: 'ブログ', position: 'left'},
        {href: RELEASES, label: 'ダウンロード', position: 'right'},
        {href: ISSUES, label: '不具合・要望', position: 'right'},
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'ドキュメント',
          items: [
            {label: 'はじめに', to: '/start'},
            {label: 'メイン画面とルート', to: '/main'},
            {label: '自分の声を VRChat に届ける', to: '/voice-changer'},
            {label: '声とエンジン', to: '/voices'},
            {label: '設定の一覧', to: '/settings'},
            {label: 'FAQ', to: '/faq'},
          ],
        },
        {
          title: 'サポート',
          items: [
            {label: 'ダウンロード (GitHub Releases)', href: RELEASES},
            {label: '不具合・要望 (GitHub Issues)', href: ISSUES},
            {label: 'VRCT 本体', href: 'https://github.com/misyaguziya/VRCT'},
            {label: 'ブログ (変更点)', to: '/blog'},
          ],
        },
        {
          title: 'Community',
          items: [{label: 'X', href: 'https://x.com/misya_ai'}],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} m's software. 本サイトの文章・画像の無断転載・転用を禁じます。`,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
