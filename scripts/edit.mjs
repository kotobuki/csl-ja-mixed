// 公式スタイルを書き換えるための補助関数。
// 置換対象がちょうど1か所でなければ止める。公式スタイルの更新で構造が変わったことに気づくため。

export function replaceOnce(text, from, to) {
  const count = text.split(from).length - 1;
  if (count !== 1) {
    throw new Error(`置換対象が${count}か所あります（1か所のはず）: ${from.slice(0, 80)}`);
  }
  return text.replace(from, () => to);
}

// start で始まり、その後の最初の end で終わる部分を書き換える。
export function replaceBlock(text, start, end, edit) {
  const count = text.split(start).length - 1;
  if (count !== 1) {
    throw new Error(`開始位置が${count}か所あります（1か所のはず）: ${start}`);
  }
  const from = text.indexOf(start);
  const to = text.indexOf(end, from);
  if (to < 0) throw new Error(`終了位置が見つかりません: ${end}`);
  return text.slice(0, from) + edit(text.slice(from, to + end.length)) + text.slice(to + end.length);
}
