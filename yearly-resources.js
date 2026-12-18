'use strict';
// 发布者和标题按 Bilibili 搜索结果记录；年份、真题与答案仅为发布者表述。
const annualResources = [
 {year:2020,direction:'supply',publisher:'BTL供配电',title:'2020注册电气工程师（供配电）专业案例（上午）真题',scope:'供配电 · 案例上午',bvid:'BV1rK4y177q3'},
 {year:2020,direction:'generation',publisher:'冯胤清电气课堂',title:'2020年发输变电专业案例真题解析下午',scope:'发输变电 · 案例下午',bvid:'BV1r841177Gn'},
 {year:2021,direction:'supply',publisher:'仟帆注册电气',title:'2021 A 01～05 注册电气工程师供配电专业案例',scope:'供配电 · 案例部分题目',bvid:'BV1kg411w71t'},
 {year:2021,direction:'generation',publisher:'冯胤清电气课堂',title:'2021年发输变电专业案例真题解析上午',scope:'发输变电 · 案例上午',bvid:'BV1Vg411i7XA'},
 {year:2022,direction:'supply',publisher:'BTL供配电',title:'2022年供配电案例真题精讲【合集】',scope:'供配电 · 案例讲解',bvid:'BV1Ae4y1s7VT'},
 {year:2022,direction:'generation',publisher:'冯胤清电气课堂',title:'2022年发输变电专业案例真题解析（上午+下午）',scope:'发输变电 · 案例讲解',bvid:'BV1UY411o7ZD'},
 {year:2023,direction:'supply',publisher:'仟帆注册电气',title:'供配电专业2023年案例真题讲解第1—5题：负荷计算',scope:'供配电 · 案例部分题目',bvid:'BV1r2421K7au'},
 {year:2023,direction:'generation',publisher:'张工注册电气工程师',title:'2023年注册电气工程师（发输变专业）案例真题详解',scope:'发输变电 · 案例讲解',bvid:'BV1FN4y1S7iU'},
 {year:2024,direction:'supply',publisher:'冯胤清电气课堂',title:'2024年注册电气工程师供配电案例真题讲解',scope:'供配电 · 案例讲解',bvid:'BV1gnDNYaEqj'},
 {year:2024,direction:'generation',publisher:'张工注册电气工程师',title:'2024年发输变电专业考试真题讲解：输电线路',scope:'发输变电 · 输电线路专题',bvid:'BV1uamoYNE73'},
 {year:2025,direction:'supply',publisher:'冯胤清电气课堂',title:'2025年注册电气工程师供配电案例（上午）真题讲解',scope:'供配电 · 案例上午',bvid:'BV1vK1vBKERe'},
 {year:2025,direction:'generation',publisher:'张工注册电气工程师',title:'2025年发输变电专业案例考试考后对答案第一场',scope:'发输变电 · 案例考后对答案',bvid:'BV1XPm3BKEWk'},
 {year:2026,direction:'supply',publisher:'大熊注册电气工程师',title:'2026年注册电气工程师供配电专业案例考试真题一题一视频',scope:'供配电 · 案例讲解',bvid:'BV1fj4A6GEs2'},
 {year:2026,direction:'generation',publisher:'张工注册电气工程师',title:'2026年发输变电专业考试案例真题答案详解考后对答案',scope:'发输变电 · 案例考后对答案',bvid:'BV1rzxR6sEsi'}
];
