/* =====================================================================
   Homentist 網站內容設定檔（案例都在這裡改）
   ---------------------------------------------------------------------
   怎麼改：只改「引號裡的文字」，不要刪掉引號、逗號、中括號、大括號。
   詳細步驟請看同資料夾的 MANUAL.md（操作手冊）。

   圖片放在 images/cases/ 底下，這裡寫的路徑是「資料夾名/檔名」，
   例如  'residence/01.jpg'  代表  images/cases/residence/01.jpg
   ===================================================================== */

/* ---------- 首頁第一張「品牌」投影片 ---------- */
const SITE = {
  hero: {
    image: 'guanyu-wenxin/01.jpg',
    lines: ['Use furniture', 'to show', 'who you are.'],   // 大標題，分三行
    zh: '用家具，說出你是誰。',
    desc: 'Homentist 以家具與軟裝，陪你把生活整理成想回家的樣子。',
    specs: [
      ['Designer', 'Rita Kung'],
      ['Service', '軟裝顧問陪跑'],
      ['Plans', 'A · B · C'],
      ['Consult', 'NT$500 起']
    ]
  }
};

/* ---------- 案例清單 ----------
   一個案例 = 下面一個 { ... } 區塊。要新增案例，複製整個區塊貼在最後一個案例後面（記得加逗號）。
   photos 的排版選項：
     'residence/01.jpg'                 → 自動判斷（直圖半幅、橫圖滿版）
     ['residence/02.jpg', 'full']       → 滿版（橫幅大圖）
     ['residence/02.jpg', 'tall']       → 直式半幅（兩張直圖會並排）
     ['residence/02.jpg', 'half']       → 橫式半幅（兩張橫圖會並排）
   photos 的第 1 張會當作案例頁最上面的大圖，其餘依序排在下面的相簿。
   slides 是首頁輪播要出現的畫面；不想上首頁輪播就整段 slides 刪掉（留空 [] 也可以）。
*/
const CASES = [

  {
    name: 'Residence',
    zh: '住宅案例',
    info: [
      ['Type', '住宅'],
      ['Space', '客廳・餐廳・主臥・衣帽間'],
      ['Style', '現代簡約・溫潤'],
      ['Area / Location', '（待補）']
    ],
    intro: '以米白、灰褐與胡桃木為底，用柔和的光線、皮革與編織材質，把開放的公共空間與安靜的臥室，整理成一致而溫潤的生活場景。',
    points: [
      'L 型皮沙發、披毯與多層次抱枕，柔化大面積的中性色',
      '芥黃寢具與紋樣抱枕，在低彩度中成為重點色',
      '間接光與層板燈，讓夜晚的氛圍更柔和',
      '胡桃木、石面與皮革，延續整體的溫潤質感'
    ],
    photos: [
      'residence/01.jpg',
      ['residence/02.jpg', 'tall'],
      ['residence/03.jpg', 'tall'],
      ['residence/04.jpg', 'full'],
      ['residence/05.jpg', 'full']
    ],
    slides: [
      {
        photo: 'residence/01.jpg',
        lines: ['Living &', 'Dining', 'in Residence'],
        zh: '客廳 × 餐廚',
        desc: '米白皮沙發、灰階長毛地毯與胡桃木餐桌，把開放空間整理成有層次的生活場景。',
        space: '客廳・餐廳・廚房'
      },
      {
        photo: 'residence/04.jpg',
        lines: ['Primary', 'Suite', 'in Residence'],
        zh: '主臥',
        desc: '間接光、米色牆面與開放式衣櫃，讓睡前的動線安靜而完整。',
        space: '主臥・更衣區'
      }
    ]
  },

  {
    name: 'GUANYU Wenxin',
    zh: '（案例中文名稱待補）',
    info: [
      ['Project', 'GUANYU Wenxin'],
      ['Space', '洽談區・弧形吧台・休憩區'],
      ['Style', '現代簡約・木質暖調'],
      ['Area / Location', '（待補）']
    ],
    intro: '淺木天花、奶油白牆面與地毯勾勒出平靜的底色；長型玻璃吊燈、層疊布面吊燈與背光檯面，讓光線本身成為空間裡的家具。',
    points: [
      '胡桃木長桌搭配弧形包覆餐椅，形成對稱而安定的洽談場景',
      '弧形檯面與背光立面，帶出空間中最有溫度的一處',
      '巧克力色沙發、橢圓石面茶几與芥黃單椅，加入色彩與材質層次',
      '長型玻璃吊燈與布面吊燈，兼具照明與雕塑感'
    ],
    photos: [
      'guanyu-wenxin/01.jpg',
      ['guanyu-wenxin/02.jpg', 'half'],
      ['guanyu-wenxin/03.jpg', 'half'],
      ['guanyu-wenxin/04.jpg', 'full']
    ],
    slides: [
      {
        photo: 'guanyu-wenxin/02.jpg',
        lines: ['Curved', 'Counter', 'GUANYU Wenxin'],
        zh: '弧形吧台與展示櫃',
        desc: '弧形檯面與背光立面，是空間裡最有溫度的一處，搭配層疊布面吊燈與銅色吧台椅。',
        space: '吧台・展示櫃'
      },
      {
        photo: 'guanyu-wenxin/03.jpg',
        lines: ['Lounge &', 'Meeting', 'GUANYU Wenxin'],
        zh: '休憩與洽談',
        desc: '巧克力色沙發、石面茶几與芥黃單椅，在淺色空間裡加入材質與色彩的層次。',
        space: '休憩區・洽談區'
      },
      {
        photo: 'guanyu-wenxin/04.jpg',
        lines: ['Light as', 'Furniture', 'GUANYU Wenxin'],
        zh: '燈具細節',
        desc: '長型玻璃吊燈與布面吊燈，兼具照明與雕塑感，讓光線成為空間裡的家具。',
        space: '燈具・細節'
      }
    ]
  }

];
