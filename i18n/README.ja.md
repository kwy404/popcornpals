<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../assets/readme/banner-dark.svg">
    <img src="../assets/readme/banner.svg" width="880" alt="popcornpals のバナー: ベルベットのカーテンが開き、映画館のソファでポップコーンを分け合う2匹のアライグマ、RoccoとPipが現れる">
  </picture>
</p>

<h1 align="center">popcornpals</h1>

<p align="center">最大4人の友だちと、同じ動画を同じ瞬間に。チャット、音声、カメラつき。ピアツーピアで、アカウント不要。</p>

<p align="center">
  <a href="https://kwy404.github.io/popcornpals/app/"><b>アプリを開く</b></a> &middot;
  <a href="https://kwy404.github.io/popcornpals/">ウェブサイト</a> &middot;
  <a href="https://kwy404.github.io/popcornpals/#extension">拡張機能</a>
</p>

<p align="center"><a href="../README.md">English</a> &middot; <a href="README.pt-BR.md">Português</a> &middot; <a href="README.es.md">Español</a> &middot; <b>日本語</b></p>

popcornpals は、すべてブラウザ上で動く無料のウォッチパーティーです。YouTube の動画、手元の動画ファイル、共有した画面を、友だちと同期して楽しめます。ルームを作り、6つの言葉を友だちに伝えて、再生を押すだけ。再生、一時停止、シーク、再生速度が、すべての画面でそろいます。映像、音声、チャットは WebRTC でブラウザ同士が直接やり取りします。間に私たちのサーバーはなく、登録も必要ありません。

## クイックスタート

1. **[kwy404.github.io/popcornpals/app](https://kwy404.github.io/popcornpals/app/)** を開き、名前を入力して **ルームを作る** を押します。
2. **友だちを招待** を押します。友だちは6つの言葉を入力するか、QRコードを読み取るか、招待リンクを開きます。3つとも同じ言葉が含まれています。
3. これで完了です。言葉が届いた瞬間に友だちはルームに入ります。読み上げも承認もなく、ルームにいる全員が新しい人と自動でつながります。
4. 観るものを選びましょう。

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../assets/readme/six-words-dark.svg">
    <img src="../assets/readme/six-words.svg" width="420" alt="プロジェクターの光に照らされた、6つの言葉が書かれた映画のチケット">
  </picture>
</p>

## 観られるもの

- **手元の動画ファイル。** ホストがローカルのファイルを1つ選ぶと、ホストの端末から全員へ配信されます。ゲストは何も選びません。画質はホストのアップロード速度に左右され、それを全ゲストで分け合います。popcornpals は実際に出ている画質を表示します。
- **最高画質モード。** 全員がすでに同じファイルを持っているときは、各自が自分のコピーを開きます。簡単なフィンガープリントでファイルが一致するか確認し、やり取りされるのは同期メッセージだけです。
- **字幕。** .srt または .vtt ファイルを読み込むと、全員に表示されます。
- **YouTube の動画。** リンクを貼り付けるだけ。全員が公式の埋め込みプレーヤーを読み込み、再生、一時停止、シーク、再生速度が同期します。
- **画面共有。** タブ、ウィンドウ、画面全体を共有できます。ブラウザが取得できる場合は音声も一緒に共有されます。
- **配信サイト(任意の拡張機能を使用)。** サイト上の各自のプレーヤーを再生、一時停止、シークします。視聴は各自のアカウントで行います。動画のキャプチャ、録画、再配信は一切せず、コピー防止にも手を加えません。

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../assets/readme/in-sync-dark.svg">
    <img src="../assets/readme/in-sync.svg" width="420" alt="同じ場面を映すテレビ、ノートパソコン、スマートフォン。それぞれにアライグマがいる">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../assets/readme/screening-room-dark.svg">
    <img src="../assets/readme/screening-room.svg" width="420" alt="小さな試写室でポップコーンを片手に映画を観る2匹のアライグマ">
  </picture>
</p>

## ルームで一緒に

- **テキストチャット**: 返信、リアクション、1:24:07 のような時刻の表記に対応。時刻をクリックすると全員がその場面に移動します。
- **音声**: 全員で通話でき、ミュートも可能。誰かが話している間は映画の音量を少し下げます。
- **ノイズ抑制**: ブラウザ標準のものに加えて、AudioWorklet で独自の信号処理を行う「強」モードがあります(ハイパスとローパス、スペクトル抑制、音声ゲート。追加の遅延は約11 ms)。
- **カメラ**: 画面の下に小さな座席として表示され、オフにすると消えます。
- **デバイスの選択**: マイク、カメラ、スピーカーを設定から選べます。
- **コンテキストメニュー**: プレーヤー、メンバー、メッセージで、右クリック、長押し、Shift+F10、メニューキーから開けます。全員を自分に同期、時刻のコピー、再生速度、ピクチャーインピクチャー、全画面、メンバーの音量や自分の端末だけでのミュート、ホストの引き継ぎ、メッセージのコピー、返信、リアクションができます。
- **リアクション**は映像の上に浮かび、ほかにも共有キュー、ホストによる操作ロック、英語、ポルトガル語、スペイン語、日本語への対応、ライトとダークのテーマ、インストールできるアプリを備えています。

## 拡張機能

拡張機能は任意で、配信サイトを使うときだけ必要です。[ウェブサイト](https://kwy404.github.io/popcornpals/#extension)から zip をダウンロードして解凍し、ブラウザの拡張機能ページでデベロッパーモードをオンにして、**パッケージ化されていない拡張機能を読み込む** を選びます。ウェブサイトに各手順と zip の SHA-256 を掲載しています。Chromium 系のブラウザで動作します。ストアでは配布していません。

## プライバシーと制限

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../assets/readme/black-screen-dark.svg">
    <img src="../assets/readme/black-screen.svg" width="420" alt="小さな鍵のマークだけが浮かぶ真っ黒な共有画面と、肩をすくめるアライグマ">
  </picture>
</p>

- 私たちのサーバーが、あなたの映像、音声、メッセージを目にすることはありません。ウェブサイトとアプリは静的ファイルです。
- WebRTC はすべての接続を DTLS で暗号化します。6つの言葉は公開 MQTT リレー上で出会いますが、言葉から作った鍵で暗号化されているため、リレーに見えるのは暗号文だけです。招待リンクでは、言葉は `#` より後ろに置かれます。この部分はブラウザからどのサーバーにも送信されません。
- 招待は1回のみ、10分間有効です。6つの言葉がそのままチケットなので、最初に使った人が入れます。2回目の確認はありません。招待したい友だちにだけ送り、友だちが入る前に漏れたら招待を閉じて新しく作ってください。
- 1つのルームに入れるのは最大5人で、全員が同時にオンラインである必要があります。
- 多くのストリーミングサービスは保護された動画の画面キャプチャをブロックするため、共有した画面は真っ黒になります。共有は契約の代わりにはなりません。
- ブラウザがホストのファイルを再生できる必要があります。MKV ファイルなど、一部の形式はすべてのブラウザでは再生できません。
- 埋め込みを許可していない YouTube の動画があり、広告は各自に表示されます。YouTube のプレーヤー上では YouTube 自身の右クリックメニューが出ます。popcornpals のメニューは、その下のコントロールバーから開きます。
- スピーカーの選択には対応したブラウザが必要です。それ以外では、システム既定の出力で音が再生されます。
- 双方が厳しい制限のあるネットワークにいると、直接接続に失敗することがあります。その場合は、設定で独自の TURN サーバーを追加してください。

## 開発

| コマンド | 内容 |
| --- | --- |
| `npm test` | ユニットテスト (Vitest) |
| `npm run lint` | ESLint |
| `npm run rules` | すべてのテキストファイルのハウスルール |
| `npm run links` | ローカルのリンクと画像をすべて確認 |
| `npm run core` | 共有モジュールを `src/` から `docs/app/core/` にコピー |
| `npm run e2e` | 偽のデバイスを使い、4つのヘッドレスブラウザで本物のウォッチパーティーを実行 |
| `npm run e2e:ext` | パッケージ化せずに読み込んだ拡張機能を、テスト用の配信ページで実行 |
| `npm run e2e:yt` | 2つのブラウザでの YouTube 同期 (ネットワークが必要) |
| `npm run readme:art` | 承認済みの絵から README のアニメーションアートを作成 |
| `npm run site` | `scripts/site/` から4言語のウェブサイトを生成 |
| `npm run site:check` | 翻訳の漏れや古くなったページがあると失敗 |
| `npm run site:og` | サイトのアートからソーシャルカードを生成 |
| `npm run serve` | `docs/` を http://127.0.0.1:8080/ で配信 |

## ウェブサイト

ウェブサイトは、夕暮れの1950年代のドライブインシアターをイメージしたもので、英語、ポルトガル語、スペイン語、日本語に対応しています。[Monsoon](https://github.com/kwy404/monsoon)、[Voodoo.js](https://github.com/kwy404/Voodoo.js)、[glyphfox](https://github.com/kwy404/glyphfox) で作られています。ページは `npm run site` が、1つのテンプレートと `scripts/site/i18n/` にある言語ごとの文言ファイルから生成します。デザインのメモは [scripts/site/DESIGN.md](../scripts/site/DESIGN.md) にあります。

[CONTRIBUTING.md](../CONTRIBUTING.md) と [SECURITY.md](../SECURITY.md) もご覧ください。

## 作者

制作は **Alexandre Kohler** ([GitHub](https://github.com/kwy404)、[LinkedIn](https://www.linkedin.com/in/alexandre-silva-173687256/))。kwy404 のほかの作品: [Monsoon](https://kwy404.github.io/monsoon/)、[Voodoo.js](https://kwy404.github.io/Voodoo.js/)、[filefinch](https://kwy404.github.io/filefinch/)、[howlden](https://kwy404.github.io/howlden/)、ほかは [GitHub](https://github.com/kwy404) で。

## ライセンス

[MIT](../LICENSE) 2026 Alexandre Kohler
