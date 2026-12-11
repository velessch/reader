import {structure,importBook,decode} from '../parser.js';
import assert from 'node:assert/strict';
const blocks=s=>s.split('\n').map(text=>({text}));
const cases=[
 ['Явные главы','Пролог\nТекст.\nГлава 1. Берег\nТекст.\nГлава 2. Море\nТекст.\nЭпилог\nТекст.',4],
 ['Части и главы','Часть I\nГлава 1\nТекст.\nГлава 2\nТекст.\nЧасть II\nГлава 3\nТекст.',5],
 ['Печатное оглавление','Содержание\nГлава 1........ 3\nГлава 2........ 9\nГлава 1\nТекст первой главы.\nГлава 2\nТекст второй главы.',2],
 ['Римские числа','I\nТекст.\n\nII\nТекст.',2],
 ['Нумерованные названия','1. Начало\nТекст.\n\n2. Продолжение\nТекст.',2],
 ['Без глав','Это обычный текст без глав.\nПродолжение.',1],
 ['Название на отдельной строке','Глава 1\n\nБЕРЕГ\nТекст.\nГлава 2\nМОРЕ\nТекст.',2],
];
for(const [n,s,k] of cases){const r=structure(blocks(s));assert.equal(r.chapters.length,k,n);console.log('OK:',n);}
assert.equal(structure(blocks(cases.at(-1)[1])).chapters[0].title,'Глава 1 — БЕРЕГ');
const styled=structure([{text:'Начало',level:1},{text:'Текст.'},{text:'Дальше',level:1},{text:'Ещё текст.'}]);assert.equal(styled.chapters.length,2);
const b=await importBook(new File(['Глава 1\nТекст.\nГлава 2\nТекст.'],'test.txt',{type:'text/plain'}));assert.equal(b.chapters.length,2);console.log('OK: импорт TXT и стили заголовков');
