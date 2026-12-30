import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { westernCitations as citations, westernItems as items } from '../../test/western.mjs';

const upstream = readFileSync(new URL('upstream.csl', import.meta.url), 'utf8');

export default {
  '欧文の出力が、意図した違いを除いて公式スタイルと同じ'({ built, engine, render }) {
    const official = render(engine, upstream, items, citations);
    // 意図した違い：ページ範囲を省略しない、本文中の引用を全角の丸括弧で囲む
    const page = (s) => s.replaceAll('101–108', '101–8');
    const paren = (s) => s.replace(/^（(.*)）$/, '($1)');
    for (const { file, xml } of built.filter((b) => b.file.startsWith('chicago-author-date-'))) {
      const ours = render(engine, xml, items, citations);
      assert.deepEqual(ours.bibliography.map(page), official.bibliography, file);
      assert.deepEqual(ours.citations.map(paren), official.citations, file);
    }
  },
  '従来の入力方法でも、現在の入力方法と同じ出力になる'({ built, engine, render }) {
    // 従来：言語は ja、カナの名は「，マリア」、読みは Annote、原著者は「名 姓」、監訳者は翻訳者の名に「：監訳」
    const base = { id: '1', type: 'book', title: '架空の庭', publisher: '架空書店', issued: { 'date-parts': [[2021]] } };
    const original = 'Original Title: Il giardino immaginario\nOriginal Date: 2018';
    const old = {
      ...base, language: 'ja', author: [{ family: 'アルバ', given: '，マリア' }],
      translator: [{ family: '鈴木', given: '一郎：監訳' }, { family: '山田', given: '太郎' }],
      note: `Original Author: Maria Alba\n${original}`,
    };
    const current = {
      ...base, language: 'jpn', author: [{ family: 'アルバ', given: 'マリア' }],
      translator: [{ family: '山田', given: '太郎' }],
      note: `name-kana: アルバ，マリア\nOriginal Author: Alba || Maria\n${original}\nEditorial Director: 鈴木 || 一郎`,
    };
    const expected = 'アルバ，マリア　（2018）2021　『架空の庭』鈴木一郎：監訳、山田太郎：訳、架空書店。［Maria Alba. *Il giardino immaginario*.］';
    const cite = [[{ id: '1', locator: '45', label: 'page' }]];
    for (const { file, xml } of built.filter((b) => b.file.startsWith('chicago-author-date-'))) {
      for (const item of [old, current]) {
        const { bibliography, citations } = render(engine, xml, [item], cite);
        assert.deepEqual(bibliography, [expected], file);
        assert.deepEqual(citations, ['（アルバ［2018］2021, 45）'], file);
      }
    }
  },
};
