import type { Exam } from '../../types/exam';

/**
 * 2026 成都中考数学
 *
 * 录题策略（用户已定）：客观题（选择/填空）精录题干、选项、标准答案、估算分值；
 * 解答题（含公式/几何图）不强行转录公式，用一句话概述题意 + 答案要点，
 * 并配该题所在页截图（paper-N.png）供原图对照自评。
 *
 * 卷面结构：
 *   A 卷（共 100 分）= 选择题 8×4=32 + 填空题 5×4=20 + 解答题 5 题共 48
 *   B 卷（共 50 分）= 填空题 5×4=20 + 解答题 3 题共 30
 *   全卷满分 150。
 *
 * 截图：源为整页扫描，paper-1=Q1~Q6 选择, paper-2=Q7~Q14, paper-3=Q15~Q16,
 *   paper-4=Q17~Q18 及 B 卷起始 Q19~Q20, paper-5=Q21~Q24, paper-6=Q25~Q26,
 *   answer.png=参考答案页。
 *
 * 校验：全卷 mc.points + 所有 blank.points 之和 == 150（== totalScore）。
 * 答案均取自官方参考答案页（answer.png）。需人工复核之处见随附说明。
 */
export const chengdu2026Math = {
  id: 'chengdu-2026-math',
  region: '成都',
  year: 2026,
  subject: '数学',
  title: '2026 成都中考数学',
  totalScore: 150,
  answerImages: ['answer.png'],
  questions: [
    // ============ A 卷 · 第Ⅰ卷 选择题（8 题 × 4 分 = 32 分）============
    {
      no: 1, kind: 'mc', section: 'A卷·选择题',
      stem: '某人转动转盘，如果用 +3 圈表示沿逆时针方向转了 3 圈，那么沿顺时针方向转了 5 圈记作',
      options: ['-5 圈', '-2 圈', '+5 圈', '+8 圈'],
      answer: 'A', points: 4,
      images: ['q1.png'],
    },
    {
      no: 2, kind: 'mc', section: 'A卷·选择题',
      stem: '2026 年某白皮书显示，2025 年国内北斗终端产品总销量超过 4.1 亿台/套。将数据 4.1 亿用科学记数法表示为',
      options: ['4.1×10⁹', '4.1×10⁸', '41×10⁷', '4.1×10⁷'],
      answer: 'B', points: 4,
      images: ['q2.png'],
    },
    {
      no: 3, kind: 'mc', section: 'A卷·选择题',
      stem: '下列图形（四个平面展开图）经过折叠可以围成一个棱柱的是（图形见原题）',
      options: ['图 A', '图 B', '图 C', '图 D'],
      answer: 'A', points: 4,
      images: ['q3.png'],
    },
    {
      no: 4, kind: 'mc', section: 'A卷·选择题',
      stem: '下列计算正确的是',
      options: ['x³·x⁴ = x¹²', 'x² + x³ = x⁵', '(3x²y)² = 9x⁴y²', '(x-2y)² = x² - 2y²'],
      answer: 'C', points: 4,
      images: ['q4.png'],
    },
    {
      no: 5, kind: 'mc', section: 'A卷·选择题',
      stem: '如图，已知 △ABC ≌ △FDE，∠A = 40°，∠E = 62°，则 ∠EDF 的度数为（图见原题）',
      options: ['40°', '62°', '78°', '102°'],
      answer: 'C', points: 4,
      images: ['q5.png'],
    },
    {
      no: 6, kind: 'mc', section: 'A卷·选择题',
      stem: '有一首古算题：“林下牧童闹纷纷，不知人数不知竿。每六竿多十四，每人八竿恰齐足。”大意是：牧童们在树下拿着竹竿玩耍，不知有多少人与竹竿。每人 6 竿，剩余 14 竿；每人 8 竿，恰好分完。则牧童的人数和竹竿的根数分别为',
      options: ['8，64', '7，56', '6，48', '5，40'],
      answer: 'B', points: 4,
      images: ['q6.png'],
    },
    {
      no: 7, kind: 'mc', section: 'A卷·选择题',
      stem: '为了估计瓶中豆子的数量，先从瓶中取出 100 颗豆子，给这些豆子做记号后放回，充分摇匀，再从瓶中随机取出 60 颗豆子，发现其中有 5 颗带记号，则瓶中豆子的颗数约为',
      options: ['300', '600', '1000', '1200'],
      answer: 'D', points: 4,
      images: ['q7.png'],
    },
    {
      no: 8, kind: 'mc', section: 'A卷·选择题',
      stem: '已知二次函数 y = ax² + bx + c 的自变量 x 与函数 y 的几组对应值如下表：x: …, -2, -1, 0, 1, 3, …；y: …, 3, 4, 3, 0, -12, …。下列说法错误的是',
      options: [
        '函数图象的开口向下',
        '函数图象的对称轴是直线 x = -1',
        '2a + c = 0',
        'b² - 4ac > 0',
      ],
      answer: 'C', points: 4,
      images: ['q8.png'],
    },

    // ============ A 卷 · 第Ⅱ卷 二、填空题（5 题 × 4 分 = 20 分）============
    {
      no: 9, kind: 'subjective', section: 'A卷·填空题', title: '9 题 · 因式分解',
      parts: [{
        q: '因式分解：x² - 3x = ____',
        images: ['q9.png'],
        blanks: [{ answer: 'x(x-3)', points: 4 }],
      }],
    },
    {
      no: 10, kind: 'subjective', section: 'A卷·填空题', title: '10 题 · 坐标对称',
      parts: [{
        q: '在平面直角坐标系 xOy 中，点 P(3, -5) 关于 y 轴对称的点的坐标为 ____',
        images: ['q10.png'],
        blanks: [{ answer: '(-3, -5)', points: 4 }],
      }],
    },
    {
      no: 11, kind: 'subjective', section: 'A卷·填空题', title: '11 题 · 反比例关系',
      parts: [{
        q: '人的视野与车速近似满足 f = 4000/v（f 为视野，单位 °；v 为车速，单位 km/h）。当车速为 80 km/h 时，他的视野为 ____ °',
        images: ['q11.png'],
        blanks: [{ answer: '50', points: 4 }],
      }],
    },
    {
      no: 12, kind: 'subjective', section: 'A卷·填空题', title: '12 题 · 正多边形内角',
      parts: [{
        q: '正八边形的每个内角的度数是 ____ °',
        images: ['q12.png'],
        blanks: [{ answer: '135', points: 4 }],
      }],
    },
    {
      no: 13, kind: 'subjective', section: 'A卷·填空题', title: '13 题 · 矩形作弧',
      parts: [{
        q: '如图，在矩形 ABCD 中，AB = 4，BC = 6，分别以 B、C 两点为圆心，以 AB 的长为半径作弧，两弧在矩形 ABCD 内部交于点 P，则点 P 到 AD 所在直线的距离为 ____（图见原题）',
        images: ['q13.png'],
        blanks: [{ answer: '4 - √7', points: 4 }],
      }],
    },

    // ============ A 卷 · 三、解答题（5 题，共 48 分）============
    {
      no: 14, kind: 'subjective', section: 'A卷·解答题', title: '14 题 · 计算与不等式组（12 分）',
      images: ['q14.png'],
      parts: [
        {
          q: '(1) 计算：(1/3)⁻¹ - √8 + 2cos60° + |1 - 2√2|（公式见原题截图）',
          blanks: [{ label: '(1) 计算结果', answer: '3', points: 6 }],
        },
        {
          q: '(2) 解不等式组：{ 3(x+2) ≥ 2x+5 ① ；(x-1)/2 < x/3 ② }（见原题截图）',
          blanks: [{ label: '(2) 解集', answer: '-1 ≤ x < 3', points: 6 }],
        },
      ],
    },
    {
      no: 15, kind: 'subjective', section: 'A卷·解答题', title: '15 题 · 统计·课间操评分（8 分）',
      images: ['q15.png'],
      parts: [
        {
          q: '(1) 求教师评委均值 a、众数 b 的值（数据与表格见原题）',
          blanks: [{ label: '(1) a, b', answer: 'a = 85，b = 84', points: 3 }],
        },
        {
          q: '(2) 求学生评委对甲队打分分组的第几组中位数 m，并比较两队（填数及大小关系）',
          blanks: [{ label: '(2) 组号与比较', answer: '3；<', points: 2 }],
        },
        {
          q: '(3) 按教师∶学生 = 3∶2 确定最终成绩，判断该校应推广哪一队的创意课间操并说明理由',
          blanks: [{ label: '(3) 结论', answer: '该校将推广甲队的创意课间操', points: 3 }],
        },
      ],
    },
    {
      no: 16, kind: 'subjective', section: 'A卷·解答题', title: '16 题 · 智能门锁测量（8 分）',
      images: ['q16.png'],
      parts: [{
        q: '智能门锁摄像头测量应用题：求此人的头顶 M 到站立点 N 的距离（锐角三角函数，最俯角/最仰角与参考数据见原题，结果精确到 0.01 米）',
        blanks: [{ answer: '此人的头顶 M 到站立点 N 的距离约为 1.69 米', points: 8 }],
      }],
    },
    {
      no: 17, kind: 'subjective', section: 'A卷·解答题', title: '17 题 · 圆（10 分）',
      images: ['q17.png'],
      parts: [
        {
          q: '点 C 在以 AB 为直径的 ⊙O 上，连接 AC、BC，过点 C 作 CD⊥AB 于 D，圆上取点 E 使弧 CE = 弧 CB，连接 CE、BE。(1) 求证：∠ACD + ∠CBE = 90°',
          blanks: [{ label: '(1) 证明', answer: '略（证明题，对照原图自评）', points: 4 }],
        },
        {
          q: '(2) 若 sinA = 5/9，OD = 7，求 ⊙O 的半径和 BE 的长',
          blanks: [
            { label: '⊙O 半径', answer: '⊙O 的半径为 18', points: 3 },
            { label: 'BE 的长', answer: 'BE = 10√11', points: 3 },
          ],
        },
      ],
    },
    {
      no: 18, kind: 'subjective', section: 'A卷·解答题', title: '18 题 · 反比例函数与折线平移（10 分）',
      images: ['q18.png'],
      parts: [
        {
          q: '在 xOy 中，直线 y = kx 与反比例函数 y = 2/x 的图象交于 A(1, a)、B 两点，过点 A 分别作 x 轴、y 轴垂线，垂足为 C、D。(1) 求线段 AB 的长',
          blanks: [{ label: '(1) AB', answer: 'AB = 2√5', points: 3 }],
        },
        {
          q: '(2) 若 △ABP 为直角三角形（详见原题条件），求点 P 的坐标',
          blanks: [{ label: '(2) 点 P', answer: '点 P 的坐标为 (0, √5) 或 (0, 5/2)', points: 3 }],
        },
        {
          q: '(3) 平移折线探究：平移过程中 FG/GC′ 的值是否为定值？若是求出该值（详见原题）',
          blanks: [{ label: '(3) FG/GC′', answer: 'FG/GC′ = 3/2', points: 4 }],
        },
      ],
    },

    // ============ B 卷 · 一、填空题（5 题 × 4 分 = 20 分）============
    {
      no: 19, kind: 'subjective', section: 'B卷·填空题', title: '19 题 · 整式求值',
      parts: [{
        q: '已知 a + 2b = 3，则 2(2a - b) + 10b + 4 = ____',
        images: ['q19.png'],
        blanks: [{ answer: '16', points: 4 }],
      }],
    },
    {
      no: 20, kind: 'subjective', section: 'B卷·填空题', title: '20 题 · 概率',
      parts: [{
        q: '两张除颜色外完全相同的卡片，各从中间剪开分成全等的四片，洗匀后放入口袋。从这四片中随机同时取出两片，则取出的两片颜色相同的概率为 ____',
        images: ['q20.png'],
        blanks: [{ answer: '1/3', points: 4 }],
      }],
    },
    {
      no: 21, kind: 'subjective', section: 'B卷·填空题', title: '21 题 · 分式拆分',
      parts: [{
        q: '已知 (5x-5)/[(x+2)(2x-1)] = a/(x+2) + b/(2x-1)（a, b 为常数），则 a + b = ____',
        images: ['q21.png'],
        blanks: [{ answer: '2', points: 4 }],
      }],
    },
    {
      no: 22, kind: 'subjective', section: 'B卷·填空题', title: '22 题 · 直角三角形中线',
      parts: [{
        q: '如图，Rt△ABC 中 ∠C = 90°，AD 为中线，E 为 AC 上一点，∠ADE = ∠B。若 AE = 5，CD = 2，则 AB = ____（图见原题）',
        images: ['q22.png'],
        blanks: [{ answer: '7√33 / 3', points: 4 }],
      }],
    },
    {
      no: 23, kind: 'subjective', section: 'B卷·填空题', title: '23 题 · 新定义距离 L(A,B)',
      parts: [{
        q: '定义 L(A,B) = |x₁-x₂| + |y₁-y₂|。两问：① 求满足 L(O,M)=1 的点 N 组成的图形面积；② 反比例函数 y=k/x(k>0) 与运动覆盖区域面积为 26/14 时求 k（详细条件见原题）',
        images: ['q23.png'],
        blanks: [
          { label: '① 面积', answer: '2', points: 2 },
          { label: '② k 的值', answer: '3/4 或 4/3', points: 2 },
        ],
      }],
    },

    // ============ B 卷 · 二、解答题（3 题，共 30 分）============
    {
      no: 24, kind: 'subjective', section: 'B卷·解答题', title: '24 题 · 公园游览行程（8 分）',
      images: ['q24.png'],
      parts: [
        {
          q: '甲、乙两人游览公园，s-t 图象如图。(1) 直接写出 l₁、l₂ 的函数表达式',
          blanks: [{ label: '(1) 函数表达式', answer: 'l₁：s₁ = 30t + 800；l₂：s₂ = 50t', points: 4 }],
        },
        {
          q: '(2) 乙能否比甲先到达景点 4？请说明理由',
          blanks: [{ label: '(2) 结论', answer: '乙能比甲先到达景点 4', points: 4 }],
        },
      ],
    },
    {
      no: 25, kind: 'subjective', section: 'B卷·解答题', title: '25 题 · 等腰三角形拼接变换（10 分）',
      images: ['q25.png'],
      parts: [
        {
          q: '△ABC ∽ △EAD，AB = AC = nBC(n>1)，D 在 AC 上，延长 ED 交 AB 于 F。(1) 求证：AF² = FD·FE',
          blanks: [{ label: '(1) 证明', answer: '略（证明题，对照原图自评）', points: 3 }],
        },
        {
          q: '(2) 当 n = 2，AD = 1 时，求 BF 的长',
          blanks: [{ label: '(2) BF', answer: 'BF = 2/3', points: 3 }],
        },
        {
          q: '(3) 将 △EAD 绕点 E 顺时针旋转一定角度（<90°）得 △EA′D′，若 F、A′、D′ 三点共线，求 n 的值',
          blanks: [{ label: '(3) n', answer: 'n = √2 + 1', points: 4 }],
        },
      ],
    },
    {
      no: 26, kind: 'subjective', section: 'B卷·解答题', title: '26 题 · 二次函数综合（12 分）',
      images: ['q26.png'],
      parts: [
        {
          q: '直线 y = kx + 2(k>0) 与抛物线 y = x² 交于 A、B 两点，C、D 在抛物线上且 CD∥AB。(1) 若点 A 坐标为 (-1, 1)，求 k 的值和点 B 的坐标',
          blanks: [{ label: '(1) k 与点 B', answer: 'k = 1，点 B 的坐标为 (2, 4)', points: 4 }],
        },
        {
          q: '(2) 在 (1) 条件下，函数 y = (x-h)² 在 m ≤ x ≤ n 上当 x = n 处取得最大值时，求 h 的取值范围',
          blanks: [{ label: '(2) h 范围', answer: 'h ≤ 1/2', points: 4 }],
        },
        {
          q: '(3) 若 AB = 2CD，直线 AC、BD 的交点 E 恰好落在 x 轴正半轴上，求点 E 的坐标和 k 的值',
          blanks: [{ label: '(3) 点 E 与 k', answer: '点 E 的坐标为 (√2, 0)，k = 2√2', points: 4 }],
        },
      ],
    },
  ],
} satisfies Exam;

export default chengdu2026Math;
