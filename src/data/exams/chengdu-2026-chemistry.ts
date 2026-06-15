import type { Exam } from '../../types/exam';

/**
 * 2026 成都中考化学 —— 种子卷
 *
 * 用法：
 *  1. 放到 src/data/exams/ 下，并在 src/data/index.ts 注册导出。
 *  2. 截图就位后，给对应题/小问加 images，例如选择题第1题：
 *       { no: 1, kind: 'mc', ..., images: ['q1.png'] }
 *     小问截图写在 SubPart.images（如 16题(2) → images: ['q16-2.png']）。
 *     图片放在 public/exams/chengdu-2026-chemistry/ 下，命名见 CLAUDE.md §8。
 *  3. 分值为估算值（官方仅公布大题总分），UI 中可实时微调。
 *
 * 校验：全卷 mc.points + 所有 blank.points = 85（== totalScore）。
 * 注：年份按当前估分季填 2026，请按实际卷子确认。
 */
export const chengdu2026Chemistry = {
  id: 'chengdu-2026-chemistry',
  region: '成都',
  year: 2026,
  subject: '化学',
  title: '2026 成都中考化学',
  totalScore: 85,
  answerImages: ['answer.png'],
  questions: [
    // ============ 第Ⅰ卷 · 选择题（14题 × 3分 = 42分）============
    {
      no: 1, kind: 'mc', section: '第Ⅰ卷',
      stem: '酱油以黄豆、小麦为原料，原料需经过去皮、脱壳、浸泡、蒸煮等处理。原料中小麦富含',
      options: ['油脂', '蛋白质', '糖类', '无机盐'],
      answer: 'C', points: 3, // 官方答案 C（小麦富含淀粉=糖类）；原录入误为 B（蛋白质）
      images: ['q1.png'],
    },
    {
      no: 2, kind: 'mc', section: '第Ⅰ卷',
      stem: '制曲时米曲霉加入曲料中充分生长繁殖会产生多种酶，酶作反应的催化剂会促进原料充分发酵。下列有关说法错误的是',
      options: ['米曲霉属于微生物', '发酵处于真空环境', '酶能加快发酵速率', '发酵后得到混合物'],
      answer: 'B', points: 3,
      images: ['q2.png'],
    },
    {
      no: 3, kind: 'mc', section: '第Ⅰ卷',
      stem: '后期处理中，下列过程主要涉及化学变化的是',
      options: ['滤去酱渣', '加热灭菌', '调配浓度', '装瓶密封'],
      answer: 'B', points: 3,
      images: ['q3.png'],
    },
    {
      no: 4, kind: 'mc', section: '第Ⅰ卷',
      stem: '发酵产生三种关键物质，相对含量越高品质越好。根据下表数据判断，品质欠佳的酱油是：\n关键物质 ｜ 一 ｜ 二 ｜ 三 ｜ 四\n2-羟基苯甲酸乙酯：2.71／1.43／8.52／—\n2-羟基-3,4-二甲基-2-环戊烯-1-酮：12.67／10.46／10.54／8.09\n5-甲基呋喃醛：1.70／2.65／1.34／1.19',
      options: ['第一种', '第二种', '第三种', '第四种'],
      answer: 'D', points: 3,
      images: ['q4.png'], // 含数据表格，对照原题
    },
    {
      no: 5, kind: 'mc', section: '第Ⅰ卷',
      stem: '化学实验必须遵守相应规则。下列做法正确的是',
      options: ['开展化学实验必须戴护目镜', '可用酒精灯引燃另一只酒精灯', '进行化学实验时可暂时离开', '实验室的废液可定期合并处置'],
      answer: 'A', points: 3,
      images: ['q5.png'],
    },
    {
      no: 6, kind: 'mc', section: '第Ⅰ卷',
      stem: '物质性质决定用途。下列相关说法错误的是',
      options: ['氮气化学性质不活泼，用于食品防腐', '金刚石硬度大，用来裁玻璃', '水能溶解药物，配成医疗使用的溶液', '石灰浆呈白色，防止害虫产卵'],
      answer: 'D', points: 3,
      images: ['q6.png'],
    },
    {
      no: 7, kind: 'mc', section: '第Ⅰ卷',
      stem: '下列关于火灾预防或自救的方法错误的是',
      options: [
        '根据住宅特点，设计预防火灾、灭火、逃生和急救的预案',
        '电动自行车必须在规定区域充电，绝不能私拉乱接电线充电',
        '旅行住宿需了解逃生通道是否畅通，知晓“过滤式消防自救呼吸器”的位置',
        '遭遇火灾时沉着应对，火势较大产生浓烟可用湿毛巾捂住口鼻，并打开所有门窗',
      ],
      answer: 'D', points: 3,
      images: ['q7.png'],
    },
    {
      no: 8, kind: 'mc', section: '第Ⅰ卷',
      stem: '某加碘盐包装：配料为精制盐、碘酸钾；碘酸钾(以I计)18~33mg/kg。碘为53号元素，相对原子质量126.9，原子最外层电子数为7。相关说法正确的是',
      options: [
        '该海盐中碘酸钾的含量为1.5%',
        '氯化钠中钠元素和氯元素质量比为46:71',
        '碘为人体必需的常量元素，相对原子质量为126.9',
        '碘酸钾KIO₃中碘元素的化合价为+7',
      ],
      answer: 'B', points: 3,
      images: ['q8.png'],
    },
    {
      no: 9, kind: 'mc', section: '第Ⅰ卷',
      stem: '下列CO₂参加或生成的反应中，化学方程式书写和反应类型都正确的是',
      options: [
        'C + CO₂ = 2CO（化合反应）',
        'Fe₂O₃ + 3CO →(高温) 2Fe + 3CO₂（置换反应）',
        'H₂CO₃ = CO₂↑ + H₂O（分解反应）',
        '2NaOH + CO₂ = Na₂CO₃ + H₂O（中和反应）',
      ],
      answer: 'C', points: 3,
      images: ['q9.png'],
    },
    {
      no: 10, kind: 'mc', section: '第Ⅰ卷',
      stem: '下列图示实验对应说法正确的是',
      options: [
        '熄灭蜡烛时的白烟是燃烧生成的CO',
        '红墨水在水中扩散，可以说明分子在不停运动',
        '热水中通氧气的实验说明白磷有氧气就能燃烧',
        '图中仪器是配制50g 10%氯化钠溶液所需的全部仪器',
      ],
      answer: 'B', points: 3,
      images: ['q10.png'], // 含图示实验，对照原题
    },
    {
      no: 11, kind: 'mc', section: '第Ⅰ卷',
      stem: '在Co-TiO₂催化下，CO₂氧化乙烷脱氢制乙烯，有助于实现“双碳”目标(微观示意图见原卷)。该反应的相关说法正确的是',
      options: [
        '分子的种类和数目都发生改变',
        '三种元素的化合价都没有改变',
        '化学方程式为 CO₂ + C₂H₆ →(Co-TiO₂) C₂H₄ + CO',
        '“双碳”中的“碳”指的是碳单质',
      ],
      answer: 'A', points: 3,
      images: ['q11.png'], // 含微观示意图，对照原题
    },
    {
      no: 12, kind: 'mc', section: '第Ⅰ卷',
      stem: '在密闭容器中加热铜与氧气可验证质量守恒定律。对反应后固体的处理，能达到目的的是',
      options: [
        '证明有铜粉 — 用磁铁靠近反应后的固体',
        '回收铜粉 — 加适量稀盐酸充分反应后过滤',
        '制得氧化铜 — 加适量氢氧化钠溶液充分反应后蒸干',
        '制硫酸铜溶液 — 加适量稀硫酸充分反应后过滤',
      ],
      answer: 'D', points: 3,
      images: ['q12.png'],
    },
    {
      no: 13, kind: 'mc', section: '第Ⅰ卷',
      stem: '下列各组物质的稀溶液中，仅用酚酞溶液及同组物质之间的反应就能鉴别出来的是',
      options: ['NaOH、H₂SO₄、HCl、BaCl₂', 'NaOH、HCl、KOH、H₂SO₄', 'KOH、NaCl、NaOH、HCl', 'KOH、BaCl₂、HCl、K₂SO₄'],
      answer: 'A', points: 3,
      images: ['q13.png'],
    },
    {
      no: 14, kind: 'mc', section: '第Ⅰ卷',
      stem: '用pH传感器测定“向稀氢氧化钠溶液中滴入某液体”过程中pH的变化，曲线由高pH经pH=7降到低pH(a→b→c，见原卷)。下列说法错误的是',
      options: [
        '滴入的物质是稀盐酸',
        '从a到b，溶液中有一种离子数目一直不变',
        '从b到c，溶液中溶质的质量不变',
        '加入指示剂，a、b、c三点对应的溶液可能呈现不同颜色',
      ],
      answer: 'C', points: 3,
      images: ['q14.png'], // 含 pH 曲线，对照原题
    },

    // ============ 第Ⅱ卷 · 非选择题（共43分）============
    {
      no: 15, kind: 'subjective', section: '第Ⅱ卷', title: '15题 · 航天材料',
      images: ['q15.png', 'q15b.png'],
      parts: [
        {
          q: '(1) 长征三号乙运载火箭用偏二甲肼(C₂H₈N₂)作燃料发射“北斗”卫星，N₂O₄作助燃剂。',
          blanks: [
            { label: '偏二甲肼中质量分数最低的元素', answer: '氢', points: 1 },
            { label: 'N₂O₄ 的名称读作', answer: '四氧化二氮', points: 1 },
          ],
        },
        {
          q: '(2) “天宫”空间站宇航员每日摄入蛋白质不低于130g，某日摄入蛋白质的27%由牛肉(蛋白质含量约25~30%)提供。',
          blanks: [
            { label: '当日食用牛肉质量应不低于 ___ g', answer: '117', points: 1 },
            { label: '空间站水资源回收再利用的合理化建议(一条)', answer: '合理即可，如：冷凝回收水蒸气、净化后循环使用', points: 1 },
          ],
        },
        {
          q: '(3) “嫦娥”六号机械臂主材使用碳化硅颗粒增强铝基材料。',
          blanks: [
            { label: '该材料属于(复合材料 / 合成材料)', answer: '复合材料', points: 1 },
            { label: '月壤样品中 Al₂O₃ 属于 ___ (物质类别)', answer: '氧化物', points: 1 },
          ],
        },
        {
          q: '(4) “天问二号”柔性太阳电池翼使用折纸超材料。',
          blanks: [
            { label: '折纸结构应用在航天领域的优点(一条)', answer: '合理即可，如：折叠后体积小便于发射运输、展开后受光面积大', points: 1 },
            { label: '给锂离子蓄电池充电时不涉及的能量形式(a太阳能 b化学能 c电能 d生物质能)', answer: 'd', points: 1 },
          ],
        },
      ],
    },
    {
      no: 16, kind: 'subjective', section: '第Ⅱ卷', title: '16题 · 金属材料',
      images: ['q16.png'],
      parts: [
        {
          q: '(1) 图1中，Fe 经转化⑤(与稀盐酸/稀硫酸反应)得到某物质。',
          blanks: [
            { label: '转化⑤得到的物质(化学式)', answer: 'H₂', points: 1 },
            { label: '能生成该物质的理由', answer: '在金属活动性顺序里，铁排在氢前，能置换出稀盐酸、稀硫酸中的氢', points: 2 },
          ],
        },
        {
          q: '(2) 图2三支试管：⑥氧气+蒸馏水+铁钉、⑦蒸馏水+铁钉、⑧氧气+铁钉。要证明铁生锈一定有氧气参与，实验用到控制变量法。',
          blanks: [
            { label: '必须完成的实验组合(填编号)', answer: '⑥⑦', points: 1 },
            { label: '控制变量法的原理', answer: '将多变量问题变成多个单变量问题分别研究，最后再综合解决', points: 2 },
          ],
        },
        {
          q: '(3) 用足量稀硫酸与10.0g铜镍合金反应，产生氢气0.1g，反应原理 H₂SO₄ + Ni = NiSO₄ + H₂↑。',
          blanks: [
            { label: '计算该合金中镍的质量分数', answer: '设镍质量x：Ni ~ H₂，相对质量 59:2 = x:0.1g，得 x=2.95g；质量分数 = 2.95/10.0 × 100% = 29.5%', points: 4 },
          ],
        },
      ],
    },
    {
      no: 17, kind: 'subjective', section: '第Ⅱ卷', title: '17题 · 气体的制取与检验',
      images: ['q17.png'],
      parts: [
        {
          q: '(1) 用装置A(锥形瓶+长颈漏斗)制二氧化碳，连接装置、检查气密性后。',
          blanks: [{ label: '接下来的操作', answer: '在锥形瓶里放入几小块石灰石(用双孔橡胶塞塞住瓶口)，往长颈漏斗中加入适量稀盐酸', points: 1 }],
        },
        {
          q: '(2) 用装置A制二氧化碳。',
          blanks: [{ label: '反应的化学方程式', answer: 'CaCO₃ + 2HCl = CaCl₂ + H₂O + CO₂↑', points: 2 }],
        },
        {
          q: '(3) 将二氧化碳通入装置B(内装紫色石蕊溶液)。',
          blanks: [{ label: '观察到的现象', answer: '溶液由紫色变成红色', points: 1 }],
        },
        {
          q: '(4) 用装置C(澄清石灰水)检验二氧化碳。',
          blanks: [{ label: '反应的化学方程式', answer: 'CO₂ + Ca(OH)₂ = CaCO₃↓ + H₂O', points: 2 }],
        },
        {
          q: '(5) 若用装置A来制氧气(过氧化氢 + 二氧化锰)。',
          blanks: [{ label: '不易得到平稳氧气流的原因', answer: '用长颈漏斗会使加入的过氧化氢溶液与二氧化锰迅速接触(大量反应)，不利于控制反应速率', points: 1 }],
        },
        {
          q: '(6) 装置D和E组成储气装置(E中有水)。',
          blanks: [{ label: '排出气体最简易的操作', answer: '使装置E完全高于装置D、放置平稳，再打开弹簧夹', points: 1 }],
        },
      ],
    },
    {
      no: 18, kind: 'subjective', section: '第Ⅱ卷', title: '18题 · 硝酸钾的制备',
      images: ['q18.png'],
      parts: [
        {
          q: '(1) 设备1中，菱苦土(MgO)与硝酸溶液反应除杂。',
          blanks: [{ label: '反应的化学方程式', answer: 'MgO + 2HNO₃ = Mg(NO₃)₂ + H₂O', points: 2 }],
        },
        {
          q: '(2) 生产中菱苦土需分批次投入。',
          blanks: [{ label: '硝酸溶液需 ___，才能让反应平稳进行', answer: '缓慢加入', points: 1 }],
        },
        {
          q: '(3) 设备2中(加入氯化钾固体)保持较高温度和匀速搅拌较长时间。',
          blanks: [{ label: '目的是', answer: '让氯化钾溶解更多、更充分', points: 1 }],
        },
        {
          q: '(4) 冷却器中会析出大量 KNO₃ 晶体(结合溶解度曲线)。',
          blanks: [{ label: '原因是', answer: '硝酸钾的溶解度受温度变化影响大，降温更利于其结晶析出', points: 1 }],
        },
        {
          q: '(5) 分离后得到母液。',
          blanks: [{ label: '母液中主要含有的两种物质', answer: '水、氯化镁', points: 1 }],
        },
        {
          q: '(6) 硝酸钾是重要化工产品，也是优质化肥。',
          blanks: [{ label: '它属于 ___ 肥料(填化肥种类)', answer: '复合(肥)', points: 1 }],
        },
      ],
    },
    {
      no: 19, kind: 'subjective', section: '第Ⅱ卷', title: '19题 · 碳酸钠',
      images: ['q19.png', 'q19b.png'],
      parts: [
        {
          q: '(1) 侯氏制碱法：①NaCl+CO₂+NH₃+H₂O→NaHCO₃↓+NH₄Cl；②2NaHCO₃→(△)Na₂CO₃+CO₂↑+H₂O。碳酸钠俗称纯碱。',
          blanks: [{ label: '碳酸氢钠俗称', answer: '小苏打', points: 1 }],
        },
        {
          q: '(2) 根据上述反应原理分析。',
          blanks: [{ label: '可以循环利用的物质是', answer: 'CO₂、H₂O（二氧化碳和水）', points: 1 }],
        },
        {
          q: '(3) 任务二·碳酸钠制氢氧化钠：试管A中碳酸钠溶液与澄清石灰水反应。',
          blanks: [{ label: '反应的化学方程式', answer: 'Na₂CO₃ + Ca(OH)₂ = CaCO₃↓ + 2NaOH', points: 2 }],
        },
        {
          q: '(4) 取试管A上层清液，分别滴入硫酸铜溶液(B)和碳酸钠溶液(C)。B出现蓝色沉淀，C无明显变化。',
          blanks: [{ label: '判断上层清液中溶质是否只有氢氧化钠并说明理由', answer: '否(不能确定只有NaOH)；未设计实验证明碳酸根离子是否存在，溶质可能还含有碳酸钠', points: 2 }],
        },
        {
          q: '(5) 试管C中加入碳酸钠溶液后无明显变化。',
          blanks: [{ label: '实验后一定含有的阴离子(写离子符号)', answer: 'OH⁻、CO₃²⁻', points: 1 }],
        },
        {
          q: '(6) 任务三·各取1g碳酸钠、碳酸氢钠分别与足量稀硫酸在100mL Y形管中反应，塞子都被冲出(常温CO₂密度1.997g/L)。',
          blanks: [{ label: '通过计算说明塞子被冲出的原因', answer: '1g Na₂CO₃约生成208mL CO₂、1g NaHCO₃约生成262mL CO₂，均远大于Y形管100mL容积，压强过大将塞子冲出', points: 1 }],
        },
        {
          q: '(7) 各取0.5g两种固体，时间-压强曲线见图4(碳酸氢钠产气更快更多)。制作面包既要发酵时间短又要松软。',
          blanks: [{ label: '发酵粉主要成分不选碳酸钠的原因', answer: '相同条件下碳酸钠产生气体更慢、更少，发酵时间长且使面包不够松软', points: 1 }],
        },
        {
          q: '(8) 任务四·了解碳酸钠用途。A.造纸和纺织 B.作融雪剂 C.生产洗涤剂 D.生产洁厕灵',
          blanks: [{ label: '碳酸钠可用于 ___ (填序号)', answer: 'AC', points: 1 }],
        },
      ],
    },
  ],
} satisfies Exam;

export default chengdu2026Chemistry;
