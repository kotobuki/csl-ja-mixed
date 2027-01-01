# 和欧混在スタイル集（Zotero用CSL）

[English summary](#english-summary)

和文文献と欧文文献が混在する文献目録を、Zoteroで自動的に作るための引用スタイルです。欧文は公式スタイルの書式で、和文は日本語の約物に合わせた書式で出力します。Zoteroに入力したデータはそのままで、次の3つの方式を切り替えられます。

| 方式 | 和文の書式 | ファイル |
|---|---|---|
| [Chicago 18 著者年方式](#chicago-18-著者年方式) | 日本語に移すための一案 | [和文先](chicago-author-date-ja-mixed-ja-first.csl)、[欧文先](chicago-author-date-ja-mixed-western-first.csl) |
| [Chicago 18 注・文献目録方式](#chicago-18-注文献目録方式) | 日本語に移すための一案 | [和文先](chicago-notes-bibliography-ja-mixed-ja-first.csl)、[欧文先](chicago-notes-bibliography-ja-mixed-western-first.csl) |
| [APA 7](#apa-7) | 『認知科学』の様式にできるだけ準拠 | [アルファベット順](apa-ja-mixed.csl) |

いずれも、CSLプロジェクトが配布するスタイルを改変した**非公式**のものです。シカゴ大学出版局、アメリカ心理学会（APA）、日本認知科学会、Zotero、CSLプロジェクトが提供・承認したものではありません。

このREADMEに出てくる文献、人名、出版社名は、すべて架空のものです。

## 関連ツール

このスタイル集を中心に、次の4つを公開しています。**最初に試すなら、このスタイル集だけで十分です。** ほかの3つは、必要に応じて組み合わせてください。

| こういう方は | ツール | 役割 |
|---|---|---|
| Zoteroで、和文と欧文が混在する文献目録を作りたい | **csl-ja-mixed**（このリポジトリ） | 引用スタイル集 |
| Zoteroの和文文献に、言語や読みなどの不足がないか確かめたい | [zotero-ja-check](https://github.com/kotobuki/zotero-ja-check) | 不足を点検し、確認した修正案だけをZoteroに書き込むツール |
| Marpのスライドに、引用と参考文献を入れたい | [marp-csl-citations](https://github.com/kotobuki/marp-csl-citations) | VS Codeの機能拡張 |
| PandocやQuartoで、このスタイル集を使いたい | [pandoc-csl-m](https://github.com/kotobuki/pandoc-csl-m) | PandocとQuarto用のフィルター（試験版） |

## できること

- Zoteroの「言語（Language）」欄に応じて、和文と欧文の書式を文献ごとに切り替える
- 和文を五十音順、欧文をABC順に並べる（APAでは、両者を混ぜてアルファベット順に並べる）
- 訳書や訳された論文に、原著の書誌を併記する
- 監訳者と訳者、「編」と「編著」を書き分ける
- 文庫・新書などの叢書名と番号を出力する
- カナの著者名を「アルバ，マリア」のように表記する

## スタイルごとの出力例

### Chicago 18 著者年方式

目録の並び順は、「和文先」では和文（五十音順）→欧文（ABC順）、「欧文先」ではその逆です。それ以外の出力は同じです。

#### 目録の出力例

> 青木花子　2020　「架空の論文」『架空雑誌』第12巻第3号、1–20。https://doi.org/10.0000/example
>
> アルバ，マリア　（2018）2021　『架空の庭』山田太郎、佐藤花子：訳、架空書店《架空文庫5》。［Maria Alba. *Il giardino immaginario*. Editore Esempio.］
>
> 加藤一郎、佐藤次郎：編　2024　『架空の論集』架空書店。
>
> 小林三郎　2015　『架空の学位論文』博士論文、架空大学。
>
> 鈴木四郎　2023　「架空の記事」『架空サイト』2026年12月28日閲覧。https://example.com/article
>
> 山田太郎　2024　「架空の章」『架空の論集』加藤一郎、佐藤次郎：編、架空書店。
>
> Alba, Maria. (2018) 2020. *The Imaginary Garden*. Translated by Jane Doe. Example Press.
>
> Doe, Jane. 2023. *An Imaginary Book*. 4th ed. Example Series. Example Press.
>
> Roe, Richard. 2017. “An Imaginary Article.” *Journal of Imaginary Studies* 73 (4): 716–732. https://doi.org/10.0000/example-en.

#### 本文中の引用の出力例

| 種類 | 出力 |
|---|---|
| 和文 | `（青木 2020）` |
| 和文の章・節 | `（青木 2020, 第3章）`、`（青木 2020, 第3章第5節）` |
| 和文の訳書（ページ付き） | `（アルバ［2018］2021, 45）` |
| 欧文の訳書（ページ付き） | `（Alba [2018] 2020, 45）` |
| 和文と欧文の並記 | `（アルバ［2018］2021; Doe 2023; 青木 2020, 10）` |

原著の出版年は、目録では丸括弧、本文中の引用では角括弧で囲みます。元のChicagoスタイルの使い分けに合わせたものです。

### Chicago 18 注・文献目録方式

本文には注の番号だけが付き、書誌は脚注（または後注）と文献目録に出ます。並び順の違う2つのファイルがあるのは、著者年方式と同じです。

#### 1回目の注

> 青木花子「架空の論文」『架空雑誌』第12巻第3号（2020）：1–20。
>
> マリア・アルバ『架空の庭』山田太郎、佐藤花子：訳（架空書店《架空文庫5》、2021）、45［Maria Alba, *Il giardino immaginario* (Editore Esempio, 2018)］。
>
> ジュリア・エスポジト「架空の予測が陥る困難」中田雅：訳『架空思想』第926号（2001）：150［Giulia Esposito, “Imaginary predictions and predicaments,” *Journal of Imaginary Society* 13, no. 1 (1999): 44–51, https://doi.org/10.0000/original］。

#### 2回目以降の注と、複数の文献を並べた注

> エスポジト「架空の予測」、151。
>
> アルバ『架空の庭』; Jane Doe, *An Imaginary Book*, 4th ed., Example Series (Example Press, 2023); 青木「架空の論文」、10。

#### 文献目録

> 青木花子「架空の論文」『架空雑誌』第12巻第3号（2020）：1–20。https://doi.org/10.0000/example
>
> アルバ，マリア『架空の庭』山田太郎、佐藤花子：翻訳、架空書店《架空文庫5》、2021。［Alba, Maria. *Il giardino immaginario*. Editore Esempio, 2018.］
>
> エスポジト，ジュリア「架空の予測が陥る困難」中田雅：翻訳『架空思想』第926号（2001）：145–156。［Esposito, Giulia. “Imaginary predictions and predicaments.” *Journal of Imaginary Society* 13, no. 1 (1999): 44–51. https://doi.org/10.0000/original.］
>
> Doe, Jane. *An Imaginary Book*. 4th ed. Example Series. Example Press, 2023.

#### 注と文献目録の違い

和文では、元のChicagoスタイルの使い分けを、次のように日本語に移しています。

| 項目 | 注 | 文献目録 |
|---|---|---|
| カナの著者名 | マリア・アルバ（`name-full` の入力どおり） | アルバ，マリア（`name-kana` から） |
| 訳者 | `：訳` | `：翻訳` |
| 出版社と年 | 丸括弧で囲む | 囲まない |
| 著者、訳者、編者が3人以上 | 筆頭者と「ほか」 | 6人まで全員 |
| 原著の書誌 | コンマで区切る | ピリオドで区切る |
| ページ | 引用したページ | 論文全体の範囲 |
| DOIとURL | ウェブページだけ出す | 入力があればすべて出す |

- 2回目以降の注は、著者の姓、題名、引用箇所だけになります。長い題名は、Zoteroの「短縮題名（Short Title）」欄に入れた形で出せます。
- **書籍のURLも文献目録に出ます。** 取り込みのときに入った書店や図書館のURLは、不要ならZoteroで消してください。著者年方式とAPAでは、書籍のURLは出ません。

### APA 7

和文の書式は、日本認知科学会の[『認知科学』の文献引用スタイル（2021版）](https://www.jcss.gr.jp/documents/ref-style.html)に、できるだけ準拠しています。同学会が作成・承認したものではありません。欧文は公式のAPA 7スタイルのままです。**投稿するときは、必ず最新の執筆要領と照合してください。**

#### 目録

> Alba, M. (2018). *Il giardino immaginario*. Editore Esempio.（アルバ, M.　山田太郎・佐藤花子（訳）(2021). 架空の庭　架空文庫5　架空書店）
>
> 青木花子 (2020). 架空の論文　架空雑誌, *12*(3), 1–20. https://doi.org/10.0000/example
>
> Doe, J. (2023). *An Imaginary Book* (4th ed.). Example Press.
>
> Esposito, G. (1999). Imaginary predictions and predicaments. *Journal of Imaginary Society*, *13*(1), 44–51. https://doi.org/10.0000/original （エスポジト, G.　中田雅（訳）(2001). 架空の予測が陥る困難　架空思想, No. 926, 145–156.）
>
> 加藤一郎・佐藤次郎（編）(2024). 架空の論集　架空書店

#### 本文中の引用の出力例

| 種類 | 出力 |
|---|---|
| 和文 | `(青木, 2020)` |
| 訳書（ページ付き） | `(Alba, 2018 山田・佐藤訳 2021, p. 45)` |
| 和文と欧文の並記 | `(Alba, 2018 山田・佐藤訳 2021; 青木, 2020, p. 10; Doe, 2023)` |

#### 『認知科学』の様式と異なる点

| 様式の規定 | このスタイル | 対処 |
|---|---|---|
| 漢字やカナの姓と名の間に半角スペースを入れる（山田 太郎） | **スペースなしで出る（山田太郎）** | 提出前に手で補う。著者と編者は [`name-apa`](#apaの著者名) でも指定できる |
| 21人以上の著者は「十九人目 … 最後」とし、「…」の前に「・」を入れない | 「・… 」と出る | 手で直す |
| 再版は、初版の情報を和文で添える | `(Original work published 1998)` と出る | 手で直す |
| 叢書の細かな書き分け | 叢書名と番号だけを出す | 手で補う |

姓と名の間のスペースを自動にできないのは、引用エンジンが漢字やカナの姓名を区切りなしでつなぐためです。スペースを入れる裏技はありますが、題名の中の “ ” が消えるため採用していません。

## 導入

1. [最新のリリース](https://github.com/kotobuki/csl-ja-mixed/releases/latest)から、使いたい `.csl` ファイルをダウンロードします。すべてのスタイルとこのREADMEをまとめた `csl-ja-mixed-(バージョン).zip` もあります。複数のスタイルを入れても構いません。
2. Zoteroの「設定」→「引用」を開き、スタイル一覧の「＋」からファイルを追加します。
3. 文書でスタイルを選びます。Googleドキュメントでは、Zoteroメニューの文書設定（Document Preferences）から選びます。

スタイルの一覧では、標準のスタイルの近くに、次の名前で表示されます。

| ファイル | Zoteroでの表示名 |
|---|---|
| `chicago-author-date-ja-mixed-ja-first.csl` | Chicago Manual of Style 18th edition（著者年方式、和文先） |
| `chicago-author-date-ja-mixed-western-first.csl` | Chicago Manual of Style 18th edition（著者年方式、欧文先） |
| `chicago-notes-bibliography-ja-mixed-ja-first.csl` | Chicago Manual of Style 18th edition（注・文献目録方式、和文先） |
| `chicago-notes-bibliography-ja-mixed-western-first.csl` | Chicago Manual of Style 18th edition（注・文献目録方式、欧文先） |
| `apa-ja-mixed.csl` | APA Style 7th edition（和欧混在、『認知科学』参考・非公式） |

有効なCSLではないという趣旨の警告が出ることがあります。標準のCSLにない機能を使っているためで（[使っている非標準の機能](#使っている非標準の機能)）、そのまま導入できます。

更新するときも、同じ手順でファイルを追加します。確認画面は出ずに置き換わります。その後、文書でRefreshを実行してください。

## 入力のルール

出力が意図と違うときは、まずここを確かめてください。欄の名前は「日本語版の表示（英語版の表示）」の形で書いています。

### 必ず確認する項目

| 対象 | Zoteroでの入力 |
|---|---|
| 漢字の著者の和文文献 | 「言語（Language）」欄に小文字で `ja`（`ja-JP` も可） |
| カナの著者の和文文献（訳書など） | 「言語（Language）」欄に小文字で `jpn` |
| 欧文の文献 | 「言語（Language）」欄に `en`、`de`、`fr` など |
| 和文の文献すべて | 「その他（Extra）」欄に、著者の読みを `name-kana: …` の形で書く |

漢字の著者とカナの著者では、次のように書きます。

| 欄 | 漢字の著者 | カナの著者 |
|---|---|---|
| 言語（Language） | `ja` | `jpn` |
| 姓 | `青木` | `アルバ` |
| 名 | `花子` | `マリア` |
| その他（Extra） | `name-kana: あおき \|\| はなこ` | `name-kana: アルバ \|\| マリア` |

- 漢字の著者の `name-kana` は、並べ替えだけに使います。カナの著者の `name-kana` は、並べ替えに加えて、**目録の著者名として「アルバ，マリア」の形で出力**されます。
- 著者が複数いるときは、`name-kana: かとう || いちろう、さとう || じろう` のように、全員を1行に書きます。編者しかいない本には、編者の読みを入れます。
- 漢字とカナの著者が共著のときは、言語を `ja` にし、カナの著者の名の欄に `，マリア` とカンマから入力します。`name-kana` は、全員を `あおき || はなこ、アルバ || マリア` のように書きます。
- 「言語（Language）」欄が空のとき、または `日本語`、`Japanese`、`JA`、`jpn-JP` のときは、欧文の書式になります。
- 著者の姓と名は、必ず別の欄に分けます。1つの欄にまとめると、本文中の引用に氏名全体が出ます。
- 読みがない漢字の著者は、和文の最後に並びます。

### 「その他（Extra）」欄の書き方

- 項目は、欄の**先頭にまとめて**書きます。途中に普通のメモの行が入ると、それより後の項目は読まれません。
- `name-kana` のような小文字とハイフンの項目は、このスタイル集が独自に決めたものです。大文字で始めたり、スペースを入れたりすると認識されません。ほかのスタイルでは無視されます。
- 項目名の後のコロンは半角です。
- 姓と名は、どの項目でも `姓 || 名` のように、半角の `||` で区切ります。Zoteroが標準で使う書き方に合わせたものです。例外は `name-full` で、出したい形のまま書きます。
- 0.1系で案内していた区切り（空白、`,`、`，`）で入力したデータも、そのまま使えます。

使える項目は次のとおりです。使わない方式の項目が入っていても、出力には影響しません。

| 項目 | 用途 | 必要な文献 |
|---|---|---|
| `name-kana` | 五十音順の並べ替え。カナの著者では目録の著者名 | 和文すべて |
| `name-full` | 注での著者名。`マリア・アルバ` のように書く | 注方式：カナの著者 |
| `name-latin` | アルファベット順の並べ替え。`Aoki \|\| Hanako` のように書く | APA：和文（訳書を除く） |
| `name-apa` | 目録の著者名。`アルバ \|\| M.` のように書く | APA：カナの著者 |
| `supervisor` | 監修者。`木村次郎` のように書く | 監修者のいる文献（APAは訳書だけ） |
| `editor-role` | 「編」の代わりに出す役割。`編著` など | 編著など |

- `name-full` がないと、注の著者名は「アルバ，マリア」になります。著者が3人以上のときは、`マリア・アルバほか` と「ほか」まで書きます。姓を先に書く人名は、その順で書けます
- `name-latin` がない和文は、APAの目録で欧文の後ろに並びます。

### 訳書と、訳された論文

言語を `jpn` にし、原著の情報を「その他（Extra）」欄に書きます。すべての方式で使える書き方は次のとおりです。

```
name-kana: アルバ || マリア
name-full: マリア・アルバ
name-apa: アルバ || M.
Original Author: Alba || Maria
Original Title: Il giardino immaginario
Original Date: 2018
Original Publisher: Editore Esempio
```

- 原著者は `姓 || 名` の形で書きます。「Maria Alba」「Alba, Maria」「Alba, M.」を、スタイルが場所に応じて書き分けます。2人以上のときは、`Original Author:` の行を人数分書きます。
- 出版年と出版社は、「原発行日（Original Date）」欄と「原発行者（Original Publisher）」欄があれば、そちらに入れても構いません。
- シカゴの2つの方式では、原著の書誌は `Original Title` があるときだけ出力されます。APAでは、`Original Author` があるものを訳書として扱います。
- 原題の大文字と小文字は、入力したまま出力されます。

訳された論文では、注方式とAPAのために、原著の掲載誌も書けます。

```
original-container-title: Journal of Imaginary Society
original-volume: 13
original-issue: 1
original-page: 44–51
original-doi: 10.0000/original
```

#### カナの訳者

氏名をカナで表記する訳者は、姓と名に分けず、`アンナ・ロッシ` のように出版物どおりの表記で1つの欄に入れます。姓と名に分けると、目録に「ロッシアンナ」とつながって出ます。著者のいる文献の編者がカナのときも同じです。漢字の訳者は、通常どおり姓と名に分けます。

APAの本文中の引用では、訳者が2人以下のときと、カナの訳者が筆頭のときに、カナの訳者は姓だけにならず、「アンナ・ロッシ訳」のように氏名全体が出ます。

#### 監訳者

Zoteroに監訳者の欄はないため、「その他（Extra）」欄に次のように書きます。訳者は、通常どおり「翻訳者名（Translator）」に入れます。

```
Editorial Director: 鈴木 || 一郎
```

`鈴木一郎：監訳、山田太郎：訳` のように出力されます。監訳者だけの本でも、同じ書き方で構いません。2人以上のときは、`Editorial Director:` の行を人数分書きます。

**`Editorial Director` を使う理由:** `Editorial Director` は本来、編集の責任者を表す項目で、監訳者を指す言葉ではありません。CSLには監訳者を表す項目がないため、このスタイル集では、監訳者の入力欄として転用しています。`translation-supervisor` のような独自の項目を作ると、引用エンジンは値を人名として扱わず、姓と名を区別できません。その場合、APAの本文中の引用で「鈴木監訳」のように姓だけを出せなくなります。

この転用のため、本来の編集責任者を `Editorial Director` に入力すると、和文の文献では監訳者として出力されます。

#### 監修者

監修者は、「その他（Extra）」欄に、出力したい形のまま書きます。著者や訳者の欄には入れません。

```
supervisor: 木村次郎
```

`木村次郎：監修、山田太郎：訳` のように出力されます。APAの目録では `木村次郎（監修）山田太郎（訳）` となり、本文中の引用には訳者だけが出ます。2人以上のときは、`木村次郎、青木花子` のように「、」でつなぎます。

シカゴの2つの方式では、訳書以外でも出力されます。APAでは、訳書のときだけ出力されます。学位論文の指導教員には使わないでください。「監修」と出力されます。

**監訳者と入力方法が違う理由:** 監訳者は、APAの本文中の引用で「鈴木監訳」のように姓だけを出すため、人名として扱われる `Editorial Director` を使います。監修者は、目録と注に氏名全体を出すだけなので、このスタイル集が独自に決めた項目で足ります。項目名は、翻訳の監修（監訳）と区別するため `supervisor` としています。ほかの引用スタイルでは出力されません。

### 編著

「編集者名（Editor）」だけを入れた本は、`加藤一郎：編` のように出力されます。「編」を変えたいときは、「その他（Extra）」欄に `editor-role: 編著` と書きます。

### APAの著者名

`name-apa` は、目録の著者名（編者だけの本では編者名）として出力されます。人と人の間は「・」でつなぎます。訳者名には使えません。

| 言語 | 入力 | 出力 |
|---|---|---|
| `jpn` | `name-apa: ロッシ \|\| A.・ベルナ \|\| L.` | ロッシ, A.・ベルナ, L. |
| `ja` | `name-apa: 山田 \|\| 太郎・佐藤 \|\| 花子` | 山田 太郎・佐藤 花子 |

漢字の著者では、姓と名の間にスペースを入れたいときに使います。漢字とカナの著者の共著では、`山田 太郎・アルバ, M.` のように、出したい形のまま書いてください。

### 叢書（文庫・新書など）

「叢書（Series）」欄に叢書名、「叢書番号（Series Number）」欄に番号を入れます。

| 入力 | 出力 |
|---|---|
| 出版社と叢書の両方 | `架空書店《架空文庫5》` |
| 叢書だけ（「出版社（Publisher）」欄を空にする） | `架空文庫5` |

### 雑誌論文

- 「巻（Volume）」欄と「号（Issue）」欄には数字だけを入れます。「第」「巻」「号」は自動で付きます。
- 合併号は `3-4` のようにハイフンでつなぎます。`3・4` は数字と認識されず、そのまま出力されます。
- `春号` のような数字でない号は、入力したまま出力されます。
- DOIがなければURLを出力します。ただしZoteroの初期設定では、ページ範囲のある論文のURLは出ません。出したいときは、Zoteroの設定で「参考文献に論文のURLを含める」を有効にしてください。

### 編著と、その中の章

- **本全体を引用する:** 種類を「書籍（Book）」にし、「編集者名（Editor）」だけを入れます。各章の執筆者は「著者（Author）」にせず、記録したい場合は「寄稿者名（Contributor）」にします。寄稿者は和文の目録には出ません。
- **章を引用する:** 種類を「書籍の章（Book Section）」にし、章の執筆者を「著者（Author）」に、本の編者を「編集者名（Editor）」に入れます。同じ人なら両方に入れます。

書籍を右クリックして「書籍の章を作成」を選ぶと、書誌を引き継いだ章を作れます。「その他（Extra）」欄の `name-kana` なども編者のもののまま複製されるので、章の執筆者の読みに書き換えてください。

### 学位論文・ウェブページ

- **学位論文:** 「種類（Type）」欄に `博士論文` などを入れます。
- **ウェブページ:** 「アクセス日時（Accessed）」欄の日付が、閲覧日として出ます。

### 引用箇所（ページ・章・節など）

引用を挿入する画面で、箇所の種類を選んで番号を入れます。

| 種類 | 入力 | 和文での出力 |
|---|---|---|
| ページ | `45`、`12-15` | `45`、`12–15`（APAでは `p. 45`、`pp. 12–15`） |
| 章 | `3`、`3-5` | `第3章`、`第3–5章` |
| 節 | `5` | `第5節` |
| 部 | `2` | `第2部` |
| 図 | `1` | `図1` |

`序章` や `第3章第5節` のように数字以外を含む入力は、そのまま出力されます。章と節の両方を示すときは、種類を「章」にして `第3章第5節` と入力します。

### 題名の表記

題名は入力したまま出力されます。“ ” と ‘ ’ も変わりません（直線の引用符 `"` は “ ” に変わることがあります）。次の点は、入力時に自分の方針でそろえてください。

- 「」の中に「」が入るときに、内側を『』に変えるか
- 副題の前のダッシュ（`——` と `――` は別の文字です）。『認知科学』の様式では、副題の前に全角コロンを使います
- 欧文の論文名に含まれる書名を斜体にするか（`<i>` と `</i>` で囲むと斜体になります）

## 公式スタイルとの違い

欧文の書式は、次の点を除いて元のスタイルのままです。APAでは、欧文の書式に違いはありません。

| 項目 | 公式 | このスタイル集 | 対象 |
|---|---|---|---|
| ページ範囲 | `716–32`（省略する） | `716–732`（省略しない） | シカゴの2方式 |
| 本文中の引用を囲む括弧 | 半角 `( )` | 全角 `（ ）` | 著者年方式 |
| 雑誌論文の「章（Section）」欄とGenre | 出力する | 出力しない | シカゴの2方式 |

- ページ範囲の設定は、スタイル全体で1つしか持てません。和文で `716–32` となるのを避けるため、省略しない設定にしています。
- 外側の括弧は、引用エンジンの制約で和文と欧文を別々にできません。別々にすると、並記したときに `(…）` と食い違います。著者年方式は日本語の論文で使うことを想定し、全角にそろえました。APAは、『認知科学』の様式に合わせて半角です。
- 雑誌論文の「章（Section）」欄には、雑誌サイトからの取り込み時に `Research Articles` などの区分名が入ることがあるため、出力から外しました。題名のない記事では出力します。

## 限界

### 仕組み上できないこと

- **漢字の読みの自動判定:** Zoteroに読みの欄はないため、`name-kana` に書く必要があります。
- **漢字やカナの姓と名の間に文字を入れること:** 引用エンジンが、姓と名を区切りなしでつなぐためです。カナの著者の「，」は、`name-kana` から出力して補います。
- **注の後の句読点の使い分け:** 1つの注に複数の文献を並べると、和文の間も半角の `; ` で区切ります。
- **ローマ字の著者名:** 「言語（Language）」欄が `ja` の文献にローマ字の著者名を入れると、`Alba Maria` のようにカンマなしで出ます。
- **漢字の著者の訳書:** 中国語圏の著者のように、漢字の著者に原著者名のローマ字を添える場合は、並べ替えの読みと原著者の書き分けを両立できません。言語を `ja` にし、原著者を `名 姓` の順で書いてください。
- **同姓の人がいるとき:** 著者と同じ姓の人が、ほかの文献の訳者などにいると、本文中の引用に氏名全体が出ることがあります。カナの著者の名を、共著のために `，マリア` と入力した文献と、`マリア` と入力した文献が1つの文書にあるときも、別人とみなされて同じことが起こります。

- **同じ訳者の訳書を1つの括弧に並べるとき（APA）:** 同じ訳者の訳書どうしが隣に並び、アルファベット順から外れることがあります。引用エンジンが、最後に出力した人名をもとに文献をまとめるためです。目録の順には影響しません。順を直すには、Zoteroの引用の入力欄で自動の並べ替えを切り、手で並べてください。

### 和文で対応していない情報

次の情報は、入力しても和文の目録に出ません。括弧内に方式を書いたものは、その方式だけの扱いです。

- 書籍の巻数、訳書以外の監修者（APA）
- 書籍の章と、会議録の論文のページ（APAでは出力）
- 報告書の番号と種別
- 雑誌記事の月日（著者年方式）
- 書籍、書籍の章、会議録の論文などのURL（著者年方式とAPA）。書店や図書館のURLが混ざりやすいため、出力しない設定にしています

### 書式が整っていないもの

- **中国語・韓国語の文献:** 専用の書式はなく、欧文の書式になります。
- **新聞記事、辞典項目、学会発表、映像、一次史料など:** 出力はされますが、和文の書式として十分に検討していません。

### 将来の互換性

このスタイルは、CSLの標準にない機能に依存しています。Zoteroの公式サポートの対象ではないため、更新によって動かなくなる可能性があります。Pandocなど、標準のCSLだけに対応するソフトでは、そのままでは使えないことがあります。PandocとQuartoでは、[pandoc-csl-m](https://github.com/kotobuki/pandoc-csl-m)（試験版）を組み合わせると使えます。

## 検討中の事項

方針を決めきれておらず、今後変える可能性があるものです。ご意見は[Discussions](https://github.com/kotobuki/csl-ja-mixed/discussions)でお寄せください。[著者年方式](https://github.com/kotobuki/csl-ja-mixed/discussions/2)と[注・文献目録方式](https://github.com/kotobuki/csl-ja-mixed/discussions/3)は、今の出力例を示した投稿で意見を募っています。

- **著者年方式での、ウェブページの閲覧日の前の読点:** 現在は `『架空サイト』2026年12月28日閲覧` です。日付が公開日のようにも読める一方、`『架空サイト』、2026年12月28日閲覧` とすると日本語として煩雑に見えるため、読点なしとしています。
- **著者年方式での、著者・年・題名の区切り:** 現在は全角スペースです。Chicagoのピリオド区切りに代わる暫定的な方法です。
- **注方式の書式全般:** 次の点は、新しく決めた一案です。
  - 注では `：訳`、目録では `：翻訳` とする使い分け
  - 2回目以降の注で、題名の後に「、」を入れること
  - 原著の書誌を、句点の前に ［ ］ で入れること
  - 版を `第2版` と括弧なしで書くこと、章の編者を書名の後に置くこと
- **APAの和文の書式:** 『認知科学』以外の様式（日本心理学会など）への対応を、どこまで行うか。ウェブページのように、様式に例のないものの書き方。
- **著者が多いときの「ほか」の前の「、」:** シカゴの2方式では、`A、B、C、ほか` のように「ほか」の前にも「、」が入ることがあります。
- **出力しない情報の扱い:** 書籍の巻数、APAでの訳書以外の監修者、章のページなどを出力するか。
- **著者年方式の外側の括弧:** 欧文の論文で使うための、半角の括弧の版を用意するか。
- **中国語・韓国語の書式:** 専用の書式を設けるか。
- **カナの訳者の姓と名を分けた入力:** 訳者用の項目を加えれば、姓と名に分けても正しく出力できます。同じ名前を2か所に入力する手間に比べて効果が限られるため、今は取り入れていません（詳細は[issue 1](https://github.com/kotobuki/csl-ja-mixed/issues/1)）。必要とする方がいるかを、[Discussions](https://github.com/kotobuki/csl-ja-mixed/discussions/4)で伺っています。

## 使っている非標準の機能

| 機能 | 用途 | 使用するファイル |
|---|---|---|
| 複数の `<layout locale="…">` | 和文と欧文の書き分け | すべて |
| `default-locale-sort` | 並べ替えの規則の指定（長音記号の扱いなど） | すべて |
| `<if locale="…">` | カナの著者の判別、和文を先にまとめる並べ替え | すべて |
| 「その他（Extra）」欄の独自の項目 | 読み、注での著者名、原著の掲載誌など | すべて |
| 団体名を `\|` で分ける機能の転用 | 独自の項目の `姓 \|\| 名` を「，」などでつなぐ | すべて |

いずれも、Zoteroが使う引用エンジンciteproc-jsの拡張機能です。

## 動作確認

引用エンジン単体では、Zotero 7.0.0、9.0.6、10.0.10、11.0.0に含まれるciteproc-jsで、上の出力例が同じになることを確認しました。文書ソフトと組み合わせた確認の状況は、次のとおりです。Googleドキュメントでの最初の確認（0.1系）には、2026年12月に、Zotero 10.0.11とmacOS 27.3.1を使いました。

| 対象 | Googleドキュメント | Word、LibreOffice |
|---|---|---|
| 著者年方式 | 和文先の版を確認 | 未確認 |
| 注・文献目録方式 | 和文先の版を確認 | 未確認 |
| APA 7 | 確認 | 未確認 |

3つの方式で、架空の文献12件（和文9件、欧文3件）を引用し、注または本文中の引用と目録が、引用エンジン単体の出力と一致することを確かめました。著者年方式では、学位論文、欧文の論文集の章、章を指定した引用も確認しています。欧文先の版は、文書ソフトではまだ確認していません。

姓と名の区切りを `||` に統一した0.2.0では、2026年12月31日に、和文5件（`||` で入力した4件と、0.1系の書き方の1件）を、Googleドキュメントで同じ3つのスタイルを使って引用しました。注または本文中の引用と目録は、引用エンジン単体の出力と一致しました。

監修者の項目 `supervisor` を加えた0.3.0では、2026年12月31日に、監修者のある訳書2冊（訳者が1人のものと3人のもの）を、Googleドキュメントで注・文献目録方式を使って引用しました。注と目録の両方で、監修者は「監修」、訳者は「訳」または「翻訳」と出ました。ほかの2つの方式の監修者は、引用エンジン単体での確認だけです。

スタイルを切り替えても目録がすぐに変わらないことがありました。その場合は、Zoteroの画面を一度前面に出してから、文書でRefreshを実行してください。

## 提出前の手順

1. Refreshを実行し、目録を最新にします。
2. 文書のコピーを作ります。
3. コピーでUnlink Citationsを実行してから、手直しします。

Unlink Citationsを実行すると、引用と目録は自動更新されなくなります。元の文書は残しておいてください。

## ご意見と不具合の報告

- **ご意見、ご質問、「自分の投稿先ではこう書く」といった情報:** [Discussions](https://github.com/kotobuki/csl-ja-mixed/discussions)にお寄せください。[関連ツール](#関連ツール)についてのものも、ここで受け付けています。
- **不具合:** このスタイル集については[Issues](https://github.com/kotobuki/csl-ja-mixed/issues)に、スタイル名、Zoteroへの入力内容、実際の出力、期待する出力を添えてお知らせください。関連ツールについては、それぞれのリポジトリのIssuesにお願いします。

## 開発

`.csl` は、公式スタイルに和文の書式を加えて生成しています。直接編集せず、`styles/` の中を変更してください。Node.js 20以降が必要です。

```sh
npm install
npm run build   # .csl を生成
npm test        # 出力を検証
```

設計の方針、引用エンジンの制約、ほかのスタイルを追加する手順は [`CLAUDE.md`](CLAUDE.md) にまとめています。Claude Code向けのファイルですが、人が読んでも分かるように書いています。

## ライセンスと出典

このリポジトリの内容は、[クリエイティブ・コモンズ 表示-継承 3.0 非移植（CC BY-SA 3.0）](https://creativecommons.org/licenses/by-sa/3.0/)で公開します。改変して再配布するときは、元の作成者と改変者の名前を残し、このライセンスの条件に従ってください。

元のスタイルは、[Citation Style Languageプロジェクト](https://citationstyles.org/)の[スタイル集](https://github.com/citation-style-language/styles)にある次の3つです。無改変の写しを、`styles/` の各フォルダに `upstream.csl` として置いています。`test/locales/` は、同プロジェクトの[ロケール集](https://github.com/citation-style-language/locales)の写しです。

| 元のスタイル | 作成者 | 版の日付 |
|---|---|---|
| `chicago-author-date.csl` | Andrew Dunning | 2025年2月9日 |
| `chicago-notes-bibliography.csl` | Andrew Dunning | 2025年2月9日 |
| `apa.csl` | Brenton M. Wiernik、Andrew Dunning（協力：Jay Pfaffman） | 2026年2月7日 |

主な変更点は次のとおりです。

- 和文の書式と、読みによる並べ替えを追加
- シカゴの2方式で、ページ範囲と雑誌論文の「章（Section）」欄の扱いを変更
- 著者年方式で、本文中の引用の括弧を変更

改変：Shigeru Kobayashi

スタイルの作成と検証、およびこのREADMEの執筆には、AnthropicのClaudeを使用しました。

## English summary

The full documentation above is in Japanese. This section covers what you need to try the styles.

These are **unofficial** Zotero styles for documents that cite both Japanese and Western-language works. Each item is formatted according to its Language field: Japanese items get Japanese punctuation and terms, and the others follow the official style with [a few differences](#differences-from-the-official-styles). All works, people and publishers in this README are fictitious.

### Styles

| Style | File | Order of the bibliography |
|---|---|---|
| Chicago 18, author-date | [`chicago-author-date-ja-mixed-ja-first.csl`](chicago-author-date-ja-mixed-ja-first.csl) | Japanese first |
| | [`chicago-author-date-ja-mixed-western-first.csl`](chicago-author-date-ja-mixed-western-first.csl) | Western languages first |
| Chicago 18, notes and bibliography | [`chicago-notes-bibliography-ja-mixed-ja-first.csl`](chicago-notes-bibliography-ja-mixed-ja-first.csl) | Japanese first |
| | [`chicago-notes-bibliography-ja-mixed-western-first.csl`](chicago-notes-bibliography-ja-mixed-western-first.csl) | Western languages first |
| APA 7 | [`apa-ja-mixed.csl`](apa-ja-mixed.csl) | One alphabetical list |

The Japanese formatting in the Chicago styles is one proposal for adapting Chicago to Japanese. In the APA style, it follows the [reference style of *Cognitive Studies* (認知科学, 2021 edition)](https://www.jcss.gr.jp/documents/ref-style.html) as closely as possible.

Example (Chicago author-date, Japanese first):

> 青木花子　2020　「架空の論文」『架空雑誌』第12巻第3号、1–20。https://doi.org/10.0000/example
>
> アルバ，マリア　（2018）2021　『架空の庭』山田太郎、佐藤花子：訳、架空書店《架空文庫5》。［Maria Alba. *Il giardino immaginario*. Editore Esempio.］
>
> Doe, Jane. 2023. *An Imaginary Book*. 4th ed. Example Series. Example Press.

### Installation

1. Download the `.csl` files you want from the [latest release](https://github.com/kotobuki/csl-ja-mixed/releases/latest).
2. In Zotero, open Settings → Cite and add each file with the “+” button.
3. Choose the style in your document's Zotero preferences.

Zotero may warn that a style is not valid CSL. This is expected, because the styles use [extensions to standard CSL](#limitations). You can install them anyway.

### Entering data in Zotero

| Field | Author's name in kanji | Author's name in katakana (such as translated works) | Western-language items |
|---|---|---|---|
| Language | `ja` | `jpn` | `en`, `de`, `fr`, etc. |
| Last name | `青木` | `アルバ` | `Doe` |
| First name | `花子` | `マリア` | `Jane` |
| Extra | `name-kana: あおき \|\| はなこ` | `name-kana: アルバ \|\| マリア` | (nothing needed) |

- Enter the language codes in lowercase. If the field is empty or contains something like `Japanese`, the item gets the Western format.
- `name-kana` gives the reading used to sort Japanese names. For katakana names, it is also printed as the author's name in the bibliography.
- Put these lines at the very top of Extra, spelled exactly as shown. Lines that come after an ordinary note are not read.
- Separate family and given names with `||`. For several authors, write them all on one line: `name-kana: かとう || いちろう、さとう || じろう`.

Other lines you can add to Extra:

| Line | Needed for | Example |
|---|---|---|
| `name-full` | Notes style: authors in katakana | `name-full: マリア・アルバ` |
| `name-latin` | APA: sorting Japanese items other than translations | `name-latin: Aoki \|\| Hanako` |
| `name-apa` | APA: authors in katakana | `name-apa: アルバ \|\| M.` |
| `Original Author`, `Original Title`, `Original Date`, `Original Publisher` | Translated works, to cite the original | `Original Author: Alba \|\| Maria` |

A complete example for a translated book:

```
name-kana: アルバ || マリア
name-full: マリア・アルバ
name-apa: アルバ || M.
Original Author: Alba || Maria
Original Title: Il giardino immaginario
Original Date: 2018
Original Publisher: Editore Esempio
```

The [Japanese section on data entry](#入力のルール) also covers translated articles, supervising translators, general supervisors (監修), book series and other cases.

### Companion tools

All three are optional, and their documentation is in Japanese.

- [zotero-ja-check](https://github.com/kotobuki/zotero-ja-check) finds missing data in Japanese items and writes the fixes you approve to Zotero.
- [marp-csl-citations](https://github.com/kotobuki/marp-csl-citations) is a VS Code extension for citations and reference slides in Marp.
- [pandoc-csl-m](https://github.com/kotobuki/pandoc-csl-m) is an experimental filter for using these styles with Pandoc and Quarto.

### Differences from the official styles

These affect Western-language items too. The APA style has none.

- Both Chicago styles print page ranges in full (`716–732`, not `716–32`), and omit the Section field and genre of journal articles.
- The author-date styles put all in-text citations in full-width parentheses （ ）.

### Limitations

- The styles depend on features outside standard CSL, mostly from CSL-M, that Zotero's citation processor, citeproc-js, supports. Zotero does not officially support them, and a future update could break the styles. Software that supports only standard CSL, such as Pandoc, may not be able to use them as they are. For Pandoc and Quarto, use [pandoc-csl-m](https://github.com/kotobuki/pandoc-csl-m) (experimental).
- All three formats have been checked in Google Docs, but the Western-first versions have not. Word and LibreOffice are untested.
- In the APA style, the space that *Cognitive Studies* requires between family and given names (山田 太郎) is not added automatically.
- Chinese and Korean items have no format of their own and are treated as Western-language items.

### Feedback and license

Comments and questions are welcome in [Discussions](https://github.com/kotobuki/csl-ja-mixed/discussions), and bug reports in [Issues](https://github.com/kotobuki/csl-ja-mixed/issues), in English or Japanese.

The styles are adapted from the CSL project's Chicago styles by Andrew Dunning, and its APA style by Brenton M. Wiernik and Andrew Dunning, with contributions by Jay Pfaffman. The contents of this repository are licensed under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Adapted by Shigeru Kobayashi. Anthropic's Claude was used to create and test the styles and to write this README.
