# VRCT-TTS-Docs

VRCT-TTS（VRCT の原文や訳文を好きな声で読み上げる Windows アプリ）の利用者向けドキュメントです。
https://misyaguziya.github.io/VRCT-TTS-Docs/

VRCT-TTS の不具合の報告・要望は、[VRCT-TTS の Issues](https://github.com/misyaguziya/VRCT-TTS/issues) で受け付けています。

## ビルド

```
npm install
npm run start   # 手元で確認
npm run build   # 公開前の確認 (リンク切れがあると失敗する)
```

master への push で GitHub Pages に公開されます（リポジトリの Settings → Pages で Source を GitHub Actions にする）。

package.json の `overrides` で webpack を 5.103.0 に固定しています（5.112 では Docusaurus 3.9.2 のビルドが
ProgressPlugin のオプション検査で失敗するため）。Docusaurus を上げたときに外せるか確認してください。
