'use strict';
{
/* =====================================================================
   Y-21 网站内容 —— 以后改网站，主要改这一段就行
   - 价格：直接改商品列表里的数字（单位：人民币）
   - 图片：用的是 Unsplash 免费图库的图片编号（photo- 后面那一串）
     想换成自己的图：把编号换成完整网址，例如 'https://xxx.com/a.jpg'
     或者把图片放进 images 文件夹，写成 'images/a.jpg'
   ===================================================================== */
const BRAND = 'Y-21';

// 社交账号：换成你自己的主页链接
const SOCIAL = [
  ['小红书', 'https://www.xiaohongshu.com/'],
  ['微博', 'https://weibo.com/'],
  ['抖音', 'https://www.douyin.com/'],
  ['Instagram', 'https://www.instagram.com/'],
  ['Pinterest', 'https://www.pinterest.com/'],
  ['YouTube', 'https://www.youtube.com/'],
];

// 分类与子分类
const CATS = [
  { k: 'woman', n: '女士', subs: ['coats', 'blazers', 'dresses', 'shirts', 'tshirts', 'knitwear', 'trousers', 'shoes', 'bags'] },
  { k: 'man', n: '男士', subs: ['blazers', 'jackets', 'shirts', 'tshirts', 'knitwear', 'trousers', 'shoes', 'bags'] },
  { k: 'kids', n: '儿童', subs: ['tops', 'sets'] },
  { k: 'home', n: '家居', subs: ['living', 'decor'] },
  { k: 'beauty', n: '美妆', subs: ['fragrance', 'makeup', 'skincare'] },
];
const SUB = { coats: '大衣', blazers: '西装', dresses: '连衣裙', shirts: '衬衫', tshirts: 'T恤', knitwear: '针织衫', trousers: '裤装', shoes: '鞋履', bags: '包袋', jackets: '夹克', tops: '上装', sets: '套装', living: '客厅', decor: '装饰', fragrance: '香水', makeup: '彩妆', skincare: '护肤' };

// 首页大片：a = 左图, b = 右图（手机上只显示 a）；tone: dark = 黑字, light = 白字；go = 点击去哪个页面
const SLIDES = {
  woman: [
    { a: '1554412933-514a83d2f3c8', b: '1571513722275-4b41940f54b8', t: '新品系列', s: '2026 秋冬', go: 'woman', tone: 'dark' },
    { a: '1566174053879-31528523f8ae', b: '1495385794356-15371f348c31', t: '晚装精选', s: '连衣裙与连体裤', go: 'woman/dresses', tone: 'light' },
    { a: '1539109136881-3be0616acf4b', b: '1485968579580-b6d095142e6e', t: '外套系列', s: '大衣与夹克', go: 'woman/coats', tone: 'light' },
  ],
  man: [
    { a: '1617127365659-c47fa864d8bc', b: '1617137968427-85924c800a22', t: '西装系列', s: '西装与西装外套', go: 'man/blazers', tone: 'dark' },
    { a: '1505022610485-0249ba5b3675', b: '1516257984-b1b4d707412e', t: '休闲时光', s: '夹克与衬衫外套', go: 'man/jackets', tone: 'light' },
  ],
  kids: [
    { a: '1503944583220-79d8926ad5e2', b: '1471286174890-9c112ffca5b4', t: '尽情玩耍', s: '儿童系列', go: 'kids', tone: 'light' },
    { a: '1514090458221-65bb69cf63e6', b: '1519238263530-99bdd11df2ea', t: '日常基础款', s: '上装与套装', go: 'kids', tone: 'light' },
  ],
  home: [
    { a: '1616486338812-3dadae4b4ace', b: '1586023492125-27b2c045efd7', t: '静谧生活', s: '家居系列', go: 'home', tone: 'dark' },
    { a: '1513694203232-719a280e022f', b: '1555041469-a586c61ea9bc', t: '柔软质感', s: '盖毯与靠垫', go: 'home/living', tone: 'light' },
  ],
  beauty: [
    { a: '1596462502278-27bfdc403348', b: '1617897903246-719242758050', t: '美妆系列', s: '彩妆与香水', go: 'beauty', tone: 'dark' },
    { a: '1592945403244-b3fbafd7f539', b: '1571781926291-c477ebfd024b', t: '日常护理', s: '护肤与身体护理', go: 'beauty/skincare', tone: 'dark' },
  ],
};

// 商品：[编号, 分类, 子分类, 名称, 价格(元), 图片, 颜色]
const P = [
  ['w1', 'woman', 'coats', '羊毛混纺长款大衣', 1299, '1554412933-514a83d2f3c8', '黑色'],
  ['w2', 'woman', 'blazers', '双排扣西装套装', 899, '1571513722275-4b41940f54b8', '象牙白'],
  ['w3', 'woman', 'dresses', '垂坠缎面连衣裙', 599, '1566174053879-31528523f8ae', '梅紫色'],
  ['w4', 'woman', 'knitwear', '镂空针织披肩', 399, '1434389677669-e08b4cac3105', '沙色'],
  ['w5', 'woman', 'dresses', '飘逸长款连衣裙', 699, '1595777457583-95e059d581b8', '红色'],
  ['w6', 'woman', 'dresses', '裹身中长连衣裙', 499, '1572804013309-59a88b7e92f1', '红色'],
  ['w7', 'woman', 'dresses', '亚麻抹胸连衣裙', 459, '1515372039744-b8f02a3ae446', '白色'],
  ['w8', 'woman', 'dresses', '系带衬衫式连衣裙', 559, '1585487000160-6ebcfceb0d03', '酒红色'],
  ['w9', 'woman', 'trousers', '阔腿挂脖连体裤', 529, '1495385794356-15371f348c31', '蓝绿色'],
  ['w10', 'woman', 'trousers', '褶裥束脚裤', 359, '1594633312681-425c7b97ccd1', '粉色'],
  ['w11', 'woman', 'coats', '宽松羽绒夹克', 799, '1548624313-0396c75e4b1a', '黄色'],
  ['w12', 'woman', 'shirts', '修身府绸衬衫', 299, '1583846783214-7229a91b20ed', '白色'],
  ['w13', 'woman', 'tshirts', '基础款纯棉T恤', 129, '1564584217132-2271feaeb3c5', '天蓝色'],
  ['w14', 'woman', 'coats', '长款西装大衣', 1099, '1529139574466-a303027c1d8b', '黑色'],
  ['w15', 'woman', 'shoes', '后空细跟高跟鞋', 459, '1543163521-1bf539c55dd2', '蓝色'],
  ['w16', 'woman', 'bags', '硬挺手提包', 399, '1584917865442-de89df76afd3', '红色'],
  ['w17', 'woman', 'bags', '柔软皮革托特包', 459, '1590874103328-eac38a683ce7', '棕褐色'],
  ['w18', 'woman', 'shirts', '一字肩荷叶边上衣', 259, '1503185912284-5271ff81b9a8', '白色'],
  ['w19', 'woman', 'dresses', '波点茶歇裙', 429, '1502716119720-b23a93e5fe1b', '红色'],
  ['w20', 'woman', 'coats', '短款格纹大衣', 899, '1485968579580-b6d095142e6e', '藏青格纹'],
  ['w21', 'woman', 'shirts', '泡泡袖衬衫', 329, '1581044777550-4cfa60707c03', '浅粉色'],
  ['w22', 'woman', 'knitwear', '粗针织毛衣', 459, '1475180098004-ca77a66827be', '奶油色'],
  ['w23', 'woman', 'dresses', '印花中长连衣裙', 499, '1496747611176-843222e1e57c', '花卉印花'],
  ['w24', 'woman', 'blazers', '短款西装外套', 699, '1539109136881-3be0616acf4b', '蓝色'],
  ['m1', 'man', 'blazers', '修身西装外套', 999, '1617127365659-c47fa864d8bc', '黑色'],
  ['m2', 'man', 'blazers', '藏青羊毛西装', 1399, '1617137968427-85924c800a22', '藏青色'],
  ['m3', 'man', 'jackets', '牛仔夹克', 459, '1611312449408-fcece27cdbb7', '中蓝色'],
  ['m4', 'man', 'shirts', '牛津纺衬衫', 299, '1620012253295-c15cc3e65df4', '浅蓝色'],
  ['m5', 'man', 'tshirts', '厚磅圆领T恤', 129, '1521572163474-6864f9cf17ab', '白色'],
  ['m6', 'man', 'knitwear', '肌理圆领毛衣', 459, '1506794778202-cad84cf45f1d', '麻灰色'],
  ['m7', 'man', 'jackets', '麂皮飞行员夹克', 899, '1591047139829-d91aecb6caea', '烟草棕'],
  ['m8', 'man', 'jackets', '工装衬衫外套', 399, '1544022613-e87ca75a784a', '卡其色'],
  ['m9', 'man', 'trousers', '直筒牛仔裤', 359, '1542272604-787c3835535d', '靛蓝色'],
  ['m10', 'man', 'shoes', '皮革运动鞋', 699, '1549298916-b41d501d3772', '驼色'],
  ['m11', 'man', 'shoes', '麂皮系带鞋', 599, '1560343090-f0409e92791a', '绿色'],
  ['m12', 'man', 'bags', '尼龙双肩包', 359, '1553062407-98eeb64c6a62', '藏青色'],
  ['m13', 'man', 'shirts', '正装衬衫领带套装', 349, '1598033129183-c4f50c736f10', '白色'],
  ['m14', 'man', 'tshirts', '图案印花T恤', 159, '1503341504253-dff4815485f1', '黑色'],
  ['m15', 'man', 'jackets', '皮夹克', 1199, '1617114919297-3c8ddb01f599', '棕色'],
  ['m16', 'man', 'blazers', '双排扣西装', 1299, '1519085360753-af0119f7cbe7', '炭灰色'],
  ['m17', 'man', 'jackets', '羊毛混纺大衣', 999, '1505022610485-0249ba5b3675', '灰色'],
  ['m18', 'man', 'jackets', '机车皮夹克', 1299, '1551028719-00167b16eac5', '黑色'],
  ['m19', 'man', 'tshirts', '纯棉卫衣', 259, '1620799140408-edc6dcb6d633', '白色'],
  ['m20', 'man', 'knitwear', '美利奴羊毛毛衣', 399, '1562157873-818bc0726f68', '酒红色'],
  ['m21', 'man', 'shirts', '宽松府绸衬衫', 259, '1523381210434-271e8be1f52b', '鼠尾草绿'],
  ['m22', 'man', 'trousers', '破洞修身牛仔裤', 329, '1541099649105-f69ad21f3246', '浅蓝色'],
  ['k1', 'kids', 'tops', '格纹法兰绒衬衫', 159, '1514090458221-65bb69cf63e6', '蓝色格纹'],
  ['k2', 'kids', 'tops', '纯棉T恤组合装', 129, '1622290291468-a28f7a7dc6a8', '白色'],
  ['k3', 'kids', 'tops', '纯棉T恤', 89, '1471286174890-9c112ffca5b4', '红色'],
  ['k4', 'kids', 'sets', '衬衫短裤套装', 199, '1519238263530-99bdd11df2ea', '藏青色'],
  ['k5', 'kids', 'sets', '夏日套装', 229, '1503944583220-79d8926ad5e2', '多色'],
  ['h1', 'home', 'living', '羊羔绒扶手椅', 2999, '1586023492125-27b2c045efd7', '芥末黄'],
  ['h2', 'home', 'living', '丝绒三人沙发', 6999, '1555041469-a586c61ea9bc', '绿色'],
  ['h3', 'home', 'decor', '粗陶花瓶套装', 299, '1616486338812-3dadae4b4ace', '原色'],
  ['h4', 'home', 'living', '亚麻靠垫套', 159, '1493663284031-b7e3aefcae8e', '灰色'],
  ['h5', 'home', 'decor', '橡木框装饰画', 359, '1484101403633-562f891dc89a', '橡木色'],
  ['h6', 'home', 'living', '羊毛混纺盖毯', 459, '1513694203232-719a280e022f', '炭灰色'],
  ['h7', 'home', 'decor', '陶瓷台灯', 599, '1522708323590-d24dbb6b0267', '白色'],
  ['b1', 'beauty', 'fragrance', '琥珀木香淡香精 100 ml', 399, '1617897903246-719242758050', ''],
  ['b2', 'beauty', 'fragrance', '玫瑰花瓣淡香水 90 ml', 329, '1592945403244-b3fbafd7f539', ''],
  ['b3', 'beauty', 'makeup', '哑光唇妆套装', 159, '1596462502278-27bfdc403348', ''],
  ['b4', 'beauty', 'skincare', '薰衣草身体乳', 129, '1571781926291-c477ebfd024b', ''],
  ['b5', 'beauty', 'skincare', '日常面霜 50 ml', 199, '1556228720-195a672e8a03', ''],
  ['b6', 'beauty', 'skincare', '清爽防晒霜 SPF 50', 149, '1556228578-8c89e6adf883', ''],
].map(([id, c, s, n, p, im, col]) => ({ id, c, s, n, p, im, col }));

const DESC = {
  coats: '翻领长袖大衣，正面口袋，暗扣开合，内衬设计。',
  blazers: '修身剪裁西装外套，平驳领长袖，腰部翻盖口袋，胸前单嵌线口袋。',
  dresses: '收腰中长连衣裙，裙摆垂坠飘逸，背部隐形拉链开合。',
  shirts: '经典领型衬衫，长袖纽扣袖口，前襟纽扣开合。',
  tshirts: '宽松版型圆领上衣，柔软纯棉针织面料。',
  knitwear: '柔软针织面料，罗纹饰边，宽松版型，便于叠穿。',
  trousers: '高腰设计，侧袋，拉链门襟和纽扣开合。',
  jackets: '经典领型长袖夹克，正面口袋，纽扣开合。',
  shoes: '圆头设计，软垫鞋垫，全天穿着舒适。',
  bags: '硬挺版型，可调节肩带，磁吸扣和内袋。',
  tops: '柔软纯棉上装，舒适版型，适合日常玩耍。',
  sets: '透气纯棉两件套，松紧腰头，穿脱方便。',
  living: '为客厅增添柔软质感，中性色调百搭各种空间。',
  decor: '手工质感装饰品，每件可能略有差异。',
  fragrance: '温暖木质调香氛，留香持久，适合日常使用。',
  makeup: '持久哑光妆效，全天舒适。',
  skincare: '轻盈日常护理，快速吸收，适合所有肤质。',
};
const COMP = s => ({ coats: '面料：70% 羊毛，30% 聚酰胺。里料：100% 粘胶纤维。', blazers: '面料：64% 聚酯纤维，33% 粘胶纤维，3% 弹性纤维。', jackets: '面料：100% 棉。里料：100% 聚酯纤维。', knitwear: '60% 棉，40% 羊毛。', trousers: '98% 棉，2% 弹性纤维。', shoes: '鞋面：100% 皮革。内里：100% 聚酯纤维。', bags: '外层：100% 聚氨酯。里料：100% 聚酯纤维。', living: '100% 天然纤维。', decor: '粗陶、木材等天然材料。', fragrance: '完整成分表见包装。', makeup: '完整成分表见包装。', skincare: '完整成分表见包装。' }[s] || '100% 棉。');
const CARE = s => ['fragrance', 'makeup', 'skincare'].includes(s) ? '请存放于阴凉干燥处，避免阳光直射。' : ['living', 'decor'].includes(s) ? '请用柔软干布清洁。' : '30ºC 机洗，请勿烘干，低温熨烫。';
const TREND = ['大衣', '连衣裙', '西装', '针织', '牛仔', '皮夹克', '香水', '家居'];
// 搜索同义词：搜左边的词，会同时找右边这些词
const ALIAS = { '外套': ['大衣', '夹克', '西装'], '皮衣': ['皮夹克'], '毛衣': ['毛衣', '针织'], '上衣': ['上衣', '衬衫', 'T恤', '卫衣'], '裙子': ['裙'], '裤子': ['裤'], '鞋子': ['鞋'], '包包': ['包'], 't恤': ['T恤'], '女装': ['@woman'], '女': ['@woman'], '男装': ['@man'], '男': ['@man'], '童装': ['@kids'], '美容': ['@beauty'] };

/* ===================== 以下是网站功能代码 ===================== */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const app = $('#app');
const CAT = Object.fromEntries(CATS.map(c => [c.k, c]));
const byId = Object.fromEntries(P.map(x => [x.id, x]));
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = n => '¥' + n.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const src = (id, w, extra = '') => /^(https?:|\/|images\/)/.test(id) ? id : `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=${w}${extra}`;
const img = (id, w = 900) => src(id, w);
const zoom = (id, w = 900, y = 0.45) => src(id, w, `&h=${Math.round(w * 1.5)}&crop=focalpoint&fp-x=.5&fp-y=${y}&fp-z=1.9`);
const ss = (id, ws = [600, 1000, 1500, 2000]) => /^(https?:|\/|images\/)/.test(id) ? '' : ws.map(w => `${img(id, w)} ${w}w`).join(',');
const sizesOf = x => x.c === 'kids' ? ['2-3 岁', '4-5 岁', '6-7 岁', '8-9 岁', '10-11 岁']
  : x.s === 'shoes' ? (x.c === 'man' ? ['39', '40', '41', '42', '43', '44'] : ['35', '36', '37', '38', '39', '40'])
  : ['bags', 'fragrance', 'makeup', 'skincare', 'living', 'decor'].includes(x.s) ? [] : ['XS', 'S', 'M', 'L', 'XL'];
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
};

/* ---------- 购物袋 ---------- */
let BAG = store.get('y21-bag', []).filter(b => b && byId[b.id]);
const bagCount = () => BAG.reduce((a, b) => a + b.q, 0);
function saveBag() { store.set('y21-bag', BAG); $('#bagn').textContent = bagCount(); }
function addToBag(id, size) {
  const f = BAG.find(b => b.id === id && b.size === size);
  f ? f.q++ : BAG.push({ id, size, q: 1 });
  saveBag(); mini(id, size);
}
let mt;
function mini(id, size) {
  const x = byId[id], m = $('#mini');
  m.innerHTML = `<img src="${img(x.im, 240)}" alt=""><div class="mi"><p class="muted">已加入购物袋</p><p>${esc(x.n)}</p><p>${[size, money(x.p)].filter(Boolean).join(' · ')}</p><a href="#bag" class="btn dark">查看购物袋</a></div>`;
  m.classList.add('on'); clearTimeout(mt); mt = setTimeout(() => m.classList.remove('on'), 4000);
}
function modal(html) {
  const m = $('#modal');
  m.innerHTML = `<div class="box" role="dialog" aria-modal="true"><p>${html}</p><button class="btn dark" id="mok">好的</button></div>`;
  m.classList.add('on'); $('#mok').focus();
}

/* ---------- 公共模块 ---------- */
const nl = () => `<form class="nl"><input type="email" name="email" required placeholder="输入你的邮箱" aria-label="邮箱"><button>订阅</button></form>`;
const soc = () => `<ul class="soc">${SOCIAL.map(([n, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${n}</a></li>`).join('')}</ul>`;
const legal = () => `<p class="legal"><a href="#help/privacy">隐私政策</a><a href="#help/terms">购买条款</a><a href="#help/cookies">Cookie 说明</a><span>© ${new Date().getFullYear()} ${BRAND}</span></p>`;
const foot = () => `<footer class="ft"><h2>订阅 Y-21 资讯</h2>${nl()}${soc()}${legal()}</footer>`;
const footPanel = () => `<div class="fp" data-tone="dark"><div class="fp-in"><h2>订阅 Y-21 资讯</h2>${nl()}${soc()}${legal()}</div></div>`;
const gicon = n => `<svg viewBox="0 0 20 12" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<rect x="${i * (20 / n) + 0.5}" y="0.5" width="${20 / n - 1.6}" height="11" fill="none" stroke="currentColor"/>`).join('')}</svg>`;

function card(x) {
  const sz = sizesOf(x);
  return `<article class="card" data-id="${x.id}"><div class="ph"><a href="#p/${x.id}" aria-label="${esc(x.n)}"><img src="${img(x.im, 600)}" srcset="${ss(x.im, [400, 600, 900, 1200])}" sizes="(max-width:760px) 50vw, 25vw" alt="${esc(x.n)}" loading="lazy"><img class="b" data-src="${zoom(x.im, 700)}" alt=""></a>${sz.length ? `<div class="qs">${sz.map(s => `<button data-size="${s}">${s}</button>`).join('')}</div>` : ''}</div><div class="meta"><a href="#p/${x.id}">${esc(x.n)}</a><button class="qa" aria-label="将${esc(x.n)}加入购物袋">+</button></div><div class="pr">${money(x.p)}</div></article>`;
}

/* ---------- 首页 ---------- */
let hio = null, hcur = 0;
function homeOff() { if (hio) hio.disconnect(); hio = null; }
function slide(s, first) {
  const L = first ? 'eager' : 'lazy';
  return `<a class="sl" href="#${s.go}" data-tone="${s.tone}"><img src="${img(s.a, 1200)}" srcset="${ss(s.a)}" sizes="(max-width:760px) 100vw, 50vw" alt="${esc(s.t)}" loading="${L}"${first ? ' fetchpriority="high"' : ''}><img src="${img(s.b, 1200)}" srcset="${ss(s.b)}" sizes="50vw" alt="" loading="${L}"><span class="cap"><b>${s.t}</b>${s.s ? `<span>${s.s}</span>` : ''}</span></a>`;
}
function home() {
  document.body.classList.add('home');
  app.innerHTML = `<div class="hw" id="hw">${CATS.map(c => `<section class="cat" tabindex="-1" aria-label="${c.n}">${(SLIDES[c.k] || []).map((s, j) => slide(s, j === 0)).join('')}${footPanel()}</section>`).join('')}</div><nav class="cnav" id="cnav" aria-label="系列">${CATS.map((c, i) => `<button data-i="${i}">${c.n}</button>`).join('')}</nav>`;
  const hw = $('#hw');
  let saved = 0; try { saved = +(sessionStorage.getItem('y21-cat') || 0) || 0; } catch (e) {}
  hcur = Math.min(CATS.length - 1, Math.max(0, saved));
  hw.scrollLeft = hcur * hw.clientWidth;
  markCat();
  hw.addEventListener('scroll', () => {
    const i = Math.round(hw.scrollLeft / hw.clientWidth);
    if (i !== hcur) { hcur = i; markCat(); try { sessionStorage.setItem('y21-cat', i); } catch (e) {} }
  }, { passive: true });
  $('#cnav').addEventListener('click', e => { const b = e.target.closest('button'); if (b) goCat(+b.dataset.i); });
  hio = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) document.body.dataset.tone = e.target.dataset.tone; }, { threshold: 0.6 });
  hw.querySelectorAll('[data-tone]').forEach(el => hio.observe(el));
}
function markCat() {
  $$('#cnav button').forEach((b, i) => b.classList.toggle('on', i === hcur));
  const c = $$('.cat')[hcur]; if (c) c.focus({ preventScroll: true });
}
function goCat(i) {
  const hw = $('#hw'); if (!hw) return;
  i = Math.max(0, Math.min(CATS.length - 1, i));
  hw.scrollTo({ left: i * hw.clientWidth, behavior: 'smooth' });
}

/* ---------- 分类列表页 ---------- */
function listing(k, sub) {
  const c = CAT[k];
  const items = P.filter(x => x.c === k && (sub === 'all' || x.s === sub));
  const subs = c.subs.filter(s => P.some(x => x.c === k && x.s === s));
  const cols = store.get('y21-cols', 4);
  app.innerHTML = `<div class="page"><div class="lst-top"><nav class="subs" aria-label="${c.n}"><span class="cn">${c.n}</span><a href="#${k}" class="${sub === 'all' ? 'on' : ''}">查看全部</a>${subs.map(s => `<a href="#${k}/${s}" class="${s === sub ? 'on' : ''}">${SUB[s]}</a>`).join('')}</nav><div class="view"><span class="muted">${items.length} 件商品</span>${[2, 4, 6].map(n => `<button data-cols="${n}" class="${n === cols ? 'on' : ''}" aria-label="每行 ${n} 个">${gicon(n)}</button>`).join('')}</div></div><div class="grid" id="grid" data-c="${cols}">${items.map(card).join('')}</div></div>${foot()}`;
  return `${SUB[sub] || '查看全部'} | ${c.n}`;
}

/* ---------- 商品详情页 ---------- */
function pdp(x) {
  const i = P.indexOf(x), sz = sizesOf(x), low = sz.length ? sz[(i * 3 + 1) % sz.length] : '';
  const ref = `${2100 + i * 37}/${100 + (i * 53) % 900}/${['800', '251', '401', '712'][i % 4]}`;
  const rel = P.filter(y => y.c === x.c && y.id !== x.id);
  const also = rel.slice(i % Math.max(1, rel.length - 3)).concat(rel).slice(0, 4);
  app.innerHTML = `<div class="pdp">
    <div class="pd-l"><h3>成分与保养</h3><p>${COMP(x.s)}</p><p class="muted">${CARE(x.s)}</p></div>
    <div class="pd-imgs"><img src="${img(x.im, 1000)}" srcset="${ss(x.im, [600, 1000, 1500])}" sizes="(max-width:900px) 82vw, 40vw" alt="${esc(x.n)}"><img src="${zoom(x.im, 1000, 0.3)}" alt="${esc(x.n)} 细节" loading="lazy"><img src="${zoom(x.im, 1000, 0.7)}" alt="${esc(x.n)} 细节" loading="lazy"></div>
    <div class="pd-r"><h1>${esc(x.n)}</h1><p class="price">${money(x.p)}</p><p>${DESC[x.s]}</p><p class="muted">${x.col ? esc(x.col) + ' | ' : ''}编号 ${ref}</p>
      ${sz.length ? `<div class="sizes" role="radiogroup" aria-label="尺码">${sz.map(s => `<button role="radio" aria-checked="false" data-size="${s}"><span>${s}</span>${s === low ? '<span class="low">库存紧张</span>' : ''}</button>`).join('')}</div><p class="err" id="err" hidden>请选择尺码</p>` : ''}
      <button class="btn dark full" id="addb">加入购物袋</button>
      <div class="pd-links">${sz.length ? '<a href="#help/size" class="lnk">尺码指南</a>' : ''}<a href="#help/shipping" class="lnk">配送、换货与退货</a></div>
    </div></div>
    <section class="also"><h2>你可能还喜欢</h2><div class="grid" data-c="4">${also.map(card).join('')}</div></section>${foot()}`;
  let pick = '';
  app.querySelectorAll('.sizes button').forEach(b => b.addEventListener('click', () => {
    pick = b.dataset.size;
    app.querySelectorAll('.sizes button').forEach(o => o.setAttribute('aria-checked', o === b));
    const er = $('#err'); if (er) er.hidden = true;
  }));
  $('#addb').addEventListener('click', () => {
    if (sz.length && !pick) { $('#err').hidden = false; return; }
    addToBag(x.id, pick);
  });
  return x.n;
}

/* ---------- 购物袋页 ---------- */
function bag() {
  const n = bagCount(), tot = BAG.reduce((a, b) => a + b.q * byId[b.id].p, 0);
  app.innerHTML = `<div class="page bagp"><h1>购物袋 (${n})</h1>${BAG.length ? `<div class="bag-wrap"><div class="rows">${BAG.map((b, i) => {
    const x = byId[b.id];
    return `<article class="row"><a href="#p/${x.id}"><img src="${img(x.im, 500)}" alt="${esc(x.n)}" loading="lazy"></a><div class="rmeta"><a href="#p/${x.id}">${esc(x.n)}</a><span>${money(x.p)}</span><span class="muted">${[x.col, b.size].filter(Boolean).map(esc).join(' | ')}</span><div class="qty"><button data-q="-1" data-i="${i}" aria-label="减少数量">−</button><span>${b.q}</span><button data-q="1" data-i="${i}" aria-label="增加数量">+</button></div><button class="lnk rm" data-rm="${i}">删除</button></div></article>`;
  }).join('')}</div><aside class="sum"><div class="tot"><span>合计</span><b>${money(tot)}</b></div><p class="muted">已含税</p><button class="btn dark full" id="co">去结算</button></aside></div>` : `<div class="empty"><p>你的购物袋是空的。</p><a class="btn dark" href="#woman">继续购物</a></div>`}</div>${foot()}`;
  const co = $('#co');
  if (co) co.addEventListener('click', () => modal('在线结算即将开放。<br>你的购物袋已保存在本设备上。'));
  return '购物袋';
}

/* ---------- 搜索页 ---------- */
function search() {
  document.body.classList.add('srchp');
  app.innerHTML = `<div class="page"><input id="q" class="qbig" type="search" placeholder="搜索商品、颜色、系列…" autocomplete="off" aria-label="搜索"><div class="trend"><span class="muted">热门搜索</span>${TREND.map(t => `<button data-t="${t}">${t}</button>`).join('')}</div><p class="muted" id="rh"></p><div class="grid" id="res" data-c="4"></div></div>${foot()}`;
  const q = $('#q'), res = $('#res'), rh = $('#rh');
  const hay = x => [x.n, CAT[x.c].n, SUB[x.s], x.col, x.c, x.s].join(' ').toLowerCase();
  const run = () => {
    const raw = q.value.trim(), v = raw.toLowerCase();
    const catHit = CATS.find(c => c.n === raw || c.k === v);
    const terms = ALIAS[v] || [v];
    const out = !v ? P.filter((_, i) => i % 5 === 0)
      : catHit ? P.filter(x => x.c === catHit.k)
      : P.filter(x => terms.some(t => t[0] === '@' ? x.c === t.slice(1) : hay(x).includes(t.toLowerCase())));
    rh.textContent = v ? `“${raw}” 共 ${out.length} 个结果` : '你可能感兴趣';
    res.innerHTML = out.map(card).join('');
  };
  q.addEventListener('input', run);
  app.querySelector('.trend').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { q.value = b.dataset.t; run(); } });
  run(); setTimeout(() => q.focus(), 50);
  return '搜索';
}

/* ---------- 登录页 ---------- */
function login() {
  app.innerHTML = `<div class="page"><div class="auth"><form id="lf" novalidate><h1>登录你的账户</h1><label class="fld"><span>邮箱</span><input type="email" id="le" autocomplete="email" required></label><label class="fld"><span>密码</span><input type="password" id="lp" autocomplete="current-password" required></label><button class="btn dark full">登录</button></form><div><h1>还没有账户？</h1><p>创建账户后，可以保存你的信息、查看订单并收藏心愿单。</p><button class="btn full" id="reg">注册</button></div></div></div>${foot()}`;
  const soon = () => modal('会员账户即将开放。<br>你的购物袋已保存在本设备上。');
  $('#lf').addEventListener('submit', e => { e.preventDefault(); e.target.reset(); soon(); });
  $('#reg').addEventListener('click', soon);
  return '登录';
}

/* ---------- 帮助页（运费、退换等政策请按你的实际情况修改） ---------- */
const HELP = [
  ['shipping', '配送', `<p>标准配送需 3–5 个工作日，加急配送需 1–2 个工作日。</p><p>订单满 ¥399.00 免标准运费。订单发出后，我们会通过邮件发送物流跟踪链接。</p>`],
  ['returns', '换货与退货', `<p>自发货之日起 30 天内可退回任何商品。商品须未穿着，并保留原始吊牌。</p><p>退款将在收到退货后 14 天内退回原支付方式。</p>`],
  ['payment', '支付', `<p>所有价格均已含税。可用的支付方式将在结算时显示。</p>`],
  ['size', '尺码指南', `<p>单位：厘米。如果介于两个尺码之间，建议选择大一码。</p><table><thead><tr><th>尺码</th><th>胸围</th><th>腰围</th><th>臀围</th></tr></thead><tbody>${[['XS', '80–84', '62–66', '88–92'], ['S', '84–88', '66–70', '92–96'], ['M', '88–92', '70–74', '96–100'], ['L', '94–98', '76–80', '102–106'], ['XL', '100–104', '82–86', '108–112']].map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`],
  ['privacy', '隐私政策', `<p>我们仅将你的信息用于处理订单；如果你订阅了资讯，也会用于向你发送资讯。你可以随时取消订阅。</p>`],
  ['terms', '购买条款', `<p>价格以人民币显示，均已含税。所有商品视库存情况而定。</p>`],
  ['cookies', 'Cookie 说明', `<p>本网站仅在你的设备上保存购物袋和浏览偏好，不使用任何广告 Cookie。</p>`],
];
function help(open) {
  app.innerHTML = `<div class="page"><div class="help"><h1>帮助</h1>${HELP.map(([id, t, h]) => `<details id="h-${id}"${id === open ? ' open' : ''}><summary>${t}</summary><div>${h}</div></details>`).join('')}</div></div>${foot()}`;
  if (open && $('#h-' + open)) setTimeout(() => $('#h-' + open).scrollIntoView({ block: 'center' }), 30);
  return '帮助';
}

/* ---------- 菜单 ---------- */
const drawer = $('#drawer'), scrim = $('#scrim');
let dtab = 0;
const XSVG = '<svg viewBox="0 0 20 20" stroke="currentColor" stroke-width="1.1"><path d="M2 2l16 16M18 2L2 18"/></svg>';
function menuList() {
  const c = CATS[dtab], subs = c.subs.filter(s => P.some(x => x.c === c.k && x.s === s));
  return `<a href="#" data-home="${dtab}">本季大片</a><a href="#${c.k}">查看全部</a><hr>${subs.map(s => `<a href="#${c.k}/${s}">${SUB[s]}</a>`).join('')}`;
}
function openMenu() {
  const k = location.hash.slice(1).split('/')[0];
  dtab = CAT[k] ? CATS.indexOf(CAT[k]) : (document.body.classList.contains('home') ? hcur : dtab);
  drawer.innerHTML = `<div class="dr-top"><button class="x" id="dx" aria-label="关闭菜单">${XSVG}</button><a href="#" class="logo">${BRAND}</a></div><nav class="dr-tabs">${CATS.map((c, i) => `<button data-tab="${i}" class="${i === dtab ? 'on' : ''}">${c.n}</button>`).join('')}</nav><nav class="dr-list" id="drl">${menuList()}</nav><div class="dr-foot"><a href="#login">登录</a><a href="#help">帮助</a><a href="#bag">购物袋</a></div>`;
  drawer.classList.add('on'); scrim.classList.add('on'); drawer.setAttribute('aria-hidden', 'false');
  document.body.classList.add('lock');
  $('#dx').focus();
}
function closeMenu() {
  drawer.classList.remove('on'); scrim.classList.remove('on'); drawer.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('lock');
}
$('#burger').addEventListener('click', openMenu);
scrim.addEventListener('click', closeMenu);
drawer.addEventListener('click', e => {
  const t = e.target;
  if (t.closest('#dx')) return closeMenu();
  const tab = t.closest('[data-tab]');
  if (tab) { dtab = +tab.dataset.tab; $$('.dr-tabs button').forEach((b, i) => b.classList.toggle('on', i === dtab)); $('#drl').innerHTML = menuList(); return; }
  const h = t.closest('[data-home]');
  if (h) {
    try { sessionStorage.setItem('y21-cat', h.dataset.home); } catch (er) {}
    if (document.body.classList.contains('home')) { e.preventDefault(); closeMenu(); goCat(+h.dataset.home); }
    return;
  }
  if (t.closest('a')) closeMenu();
});
$('.hd .logo').addEventListener('click', () => { try { sessionStorage.setItem('y21-cat', 0); } catch (e) {} if (!location.hash || location.hash === '#') { closeMenu(); goCat(0); } });

/* ---------- 全局事件 ---------- */
document.addEventListener('click', e => {
  const t = e.target;
  const qa = t.closest('.qa');
  if (qa) {
    const c = qa.closest('.card'), x = byId[c.dataset.id];
    if (!sizesOf(x).length) return addToBag(x.id, '');
    $$('.card.open').forEach(o => o !== c && o.classList.remove('open'));
    return c.classList.toggle('open');
  }
  const qs = t.closest('.qs button');
  if (qs) { const c = qs.closest('.card'); c.classList.remove('open'); return addToBag(c.dataset.id, qs.dataset.size); }
  if (!t.closest('.card')) $$('.card.open').forEach(o => o.classList.remove('open'));
  const v = t.closest('[data-cols]');
  if (v) { const n = +v.dataset.cols; store.set('y21-cols', n); $('#grid').dataset.c = n; $$('[data-cols]').forEach(b => b.classList.toggle('on', b === v)); return; }
  const q = t.closest('[data-q]');
  if (q) { const b = BAG[+q.dataset.i]; b.q += +q.dataset.q; if (b.q < 1) BAG.splice(+q.dataset.i, 1); saveBag(); return bag(); }
  const rm = t.closest('[data-rm]');
  if (rm) { BAG.splice(+rm.dataset.rm, 1); saveBag(); return bag(); }
  if (t.closest('#mok') || t.id === 'modal') $('#modal').classList.remove('on');
});
document.addEventListener('pointerover', e => {
  const c = e.target.closest && e.target.closest('.card');
  const b = c && c.querySelector('img.b[data-src]');
  if (b) { b.src = b.dataset.src; b.removeAttribute('data-src'); }
});
// 邮箱订阅：目前还没有接收邮箱的后台，先提示“即将开放”
document.addEventListener('submit', e => {
  const f = e.target.closest('.nl'); if (!f) return;
  e.preventDefault(); f.reset();
  modal('资讯订阅即将开放，敬请期待。');
});
addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeMenu(); $('#modal').classList.remove('on'); }
  if (!document.body.classList.contains('home') || /INPUT|TEXTAREA/.test(e.target.tagName)) return;
  if (e.key === 'ArrowRight') goCat(hcur + 1);
  if (e.key === 'ArrowLeft') goCat(hcur - 1);
});
addEventListener('resize', () => { const hw = $('#hw'); if (hw) hw.scrollLeft = hcur * hw.clientWidth; });

/* ---------- 路由 ---------- */
function route() {
  const [a = '', b = ''] = decodeURIComponent(location.hash.slice(1)).split('/');
  closeMenu(); homeOff();
  $('#mini').classList.remove('on');
  document.body.classList.remove('home', 'srchp');
  document.body.dataset.tone = 'dark';
  let t = '';
  if (!a) home();
  else if (CAT[a]) t = listing(a, CAT[a].subs.includes(b) ? b : 'all');
  else if (a === 'p' && byId[b]) t = pdp(byId[b]);
  else if (a === 'bag') t = bag();
  else if (a === 'search') t = search();
  else if (a === 'login') t = login();
  else if (a === 'help') t = help(b);
  else home();
  document.title = t ? `${t} | ${BRAND}` : `${BRAND} | 新品系列`;
  window.scrollTo(0, 0);
}
addEventListener('hashchange', route);
saveBag();
route();
}
