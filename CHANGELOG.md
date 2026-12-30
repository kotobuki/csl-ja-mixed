# 変更履歴

バージョン番号は[セマンティックバージョニング](https://semver.org/lang/ja/)に従います。

## 0.1.1 - 2026-12-30

Zoteroのスタイル一覧での表示名を、標準のスタイルにそろえました。出力と入力のルールは変わりません。

| 変更前 | 変更後 |
|---|---|
| Chicago 18 著者年方式・和欧混在（和文先） | Chicago Manual of Style 18th edition（著者年方式、和文先） |
| Chicago 18 著者年方式・和欧混在（欧文先） | Chicago Manual of Style 18th edition（著者年方式、欧文先） |
| Chicago 18 注・文献目録方式・和欧混在（和文先） | Chicago Manual of Style 18th edition（注・文献目録方式、和文先） |
| Chicago 18 注・文献目録方式・和欧混在（欧文先） | Chicago Manual of Style 18th edition（注・文献目録方式、欧文先） |
| APA 7・和欧混在（『認知科学』の様式を参考にした非公式版） | APA Style 7th edition（和欧混在、『認知科学』参考・非公式） |

スタイルのIDは同じなので、すでに使っている文書でスタイルを選び直す必要はありません。更新するには、`.csl` をZoteroに追加し直してください。以前の版は置き換わります。

## 0.1.0 - 2026-12-30

最初の公開版です。

- Chicago第18版の著者年方式（和文先、欧文先）
- Chicago第18版の注・文献目録方式（和文先、欧文先）
- APA第7版（和文は『認知科学』の様式にできるだけ準拠した、非公式のもの）

`csl-ja-mixed-0.1.0.zip` に、5つのスタイルとREADMEが入っています。1つだけ使うときは、必要な `.csl` を直接ダウンロードしてください。導入の手順と入力のルールは、[README](https://github.com/kotobuki/csl-ja-mixed#readme)にあります。

不具合の報告と、書式へのご意見は、[Issue](https://github.com/kotobuki/csl-ja-mixed/issues)でお寄せください。
