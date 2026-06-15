import type { Exam } from '../../types/exam';

/**
 * 2026 成都中考英语 —— A卷(100分) + B卷(50分)，满分 150。
 *
 * 录题策略（CLAUDE.md §8 + 用户指定）：
 *  - 客观题（听力 / 完成短文 / 补全对话 / 完形 / 阅读理解）逐题精录，answer 取自官方参考答案页。
 *  - 主观题（听力填空 / B卷短文填空 / 补全短文 / 完成图表 / 任务型阅读 / 书面表达）概述题目，
 *    blanks.answer 取参考答案要点，配该题所在页截图。
 *
 * 图片：
 *  - paper-1..11.png = 试卷页（对应源 44~54.png，即试卷册第 35~45 页）
 *  - answer.png      = 参考答案页（源 55.png，试卷册第 46 页）
 *
 * 听力题原文（句子/对话/短文）卷面无文字，stem 注明"听力题，按记忆判断"，并配对应页图。
 *
 * 校验：全卷 mc.points + 所有 blank.points = 150（== totalScore）。
 *  听力 30 + 完成短文 10 + 补全对话 10 + 完形 20 + 阅读 30 = A卷 100
 *  短文填空 10 + 补全短文 5 + 完成图表 10 + 任务型阅读 10 + 书面表达 15 = B卷 50
 */
export const chengdu2026English = {
  id: 'chengdu-2026-english',
  region: '成都',
  year: 2026,
  subject: '英语',
  title: '2026 成都中考英语',
  totalScore: 150,
  answerImages: ['answer.png'],
  questions: [
    // ============ A卷 第一部分 · 听力（30分）============
    // 一、听句子选答语（5题 × 1分 = 5分）Q1-5
    {
      no: 1, kind: 'mc', section: 'A卷 · 听力 · 听句子选答语',
      stem: '1. 听句子，选择正确答语（听力题，按记忆判断）。',
      options: ['Thank you.', 'All right.', 'No problem.'],
      answer: 'A', points: 1, images: ['q1.png'],
    },
    {
      no: 2, kind: 'mc', section: 'A卷 · 听力 · 听句子选答语',
      stem: '2. 听句子，选择正确答语（听力题，按记忆判断）。',
      options: ['Here you are.', 'Not at all.', 'Good idea.'],
      answer: 'C', points: 1, images: ['q1.png'],
    },
    {
      no: 3, kind: 'mc', section: 'A卷 · 听力 · 听句子选答语',
      stem: '3. 听句子，选择正确答语（听力题，按记忆判断）。',
      options: ['My pleasure.', "I'm sorry.", 'Sounds great.'],
      answer: 'B', points: 1, images: ['q1.png'],
    },
    {
      no: 4, kind: 'mc', section: 'A卷 · 听力 · 听句子选答语',
      stem: '4. 听句子，选择正确答语（听力题，按记忆判断）。',
      options: ['See you.', 'Good luck.', 'Of course.'],
      answer: 'C', points: 1, images: ['q1.png'],
    },
    {
      no: 5, kind: 'mc', section: 'A卷 · 听力 · 听句子选答语',
      stem: '5. 听句子，选择正确答语（听力题，按记忆判断）。',
      options: ['I agree.', 'What a pity.', "You're welcome."],
      answer: 'B', points: 1, images: ['q1.png'],
    },
    // 二、听句子选图片（5题 × 1分 = 5分）Q6-10
    {
      no: 6, kind: 'mc', section: 'A卷 · 听力 · 听句子选图片',
      stem: '6. 听句子，选择与内容相符的图片（听力题，看原图按记忆判断；选项 A-E 对应卷面图片）。',
      options: ['图 A', '图 B', '图 C', '图 D', '图 E'],
      answer: 'D', points: 1, images: ['q6.png'],
    },
    {
      no: 7, kind: 'mc', section: 'A卷 · 听力 · 听句子选图片',
      stem: '7. 听句子，选择与内容相符的图片（听力题，看原图按记忆判断；选项 A-E 对应卷面图片）。',
      options: ['图 A', '图 B', '图 C', '图 D', '图 E'],
      answer: 'E', points: 1, images: ['q6.png'],
    },
    {
      no: 8, kind: 'mc', section: 'A卷 · 听力 · 听句子选图片',
      stem: '8. 听句子，选择与内容相符的图片（听力题，看原图按记忆判断；选项 A-E 对应卷面图片）。',
      options: ['图 A', '图 B', '图 C', '图 D', '图 E'],
      answer: 'A', points: 1, images: ['q6.png'],
    },
    {
      no: 9, kind: 'mc', section: 'A卷 · 听力 · 听句子选图片',
      stem: '9. 听句子，选择与内容相符的图片（听力题，看原图按记忆判断；选项 A-E 对应卷面图片）。',
      options: ['图 A', '图 B', '图 C', '图 D', '图 E'],
      answer: 'C', points: 1, images: ['q6.png'],
    },
    {
      no: 10, kind: 'mc', section: 'A卷 · 听力 · 听句子选图片',
      stem: '10. 听句子，选择与内容相符的图片（听力题，看原图按记忆判断；选项 A-E 对应卷面图片）。',
      options: ['图 A', '图 B', '图 C', '图 D', '图 E'],
      answer: 'B', points: 1, images: ['q6.png'],
    },
    // 三、听对话及问题选答案（10题 × 1.5分 = 15分）Q11-20
    {
      no: 11, kind: 'mc', section: 'A卷 · 听力 · 听对话选答案',
      stem: "11. How is Judy's paper-cutting class? （听力题，按记忆判断）",
      options: ['Wonderful.', 'Difficult.', 'Funny.'],
      answer: 'A', points: 1.5, images: ['q11.png'],
    },
    {
      no: 12, kind: 'mc', section: 'A卷 · 听力 · 听对话选答案',
      stem: '12. What is the special thing for Judy in class? （听力题，按记忆判断）',
      options: ['Meeting a good teacher.', 'Having fun with other students.', 'Trying different ways of cutting.'],
      answer: 'C', points: 1.5, images: ['q11.png'],
    },
    {
      no: 13, kind: 'mc', section: 'A卷 · 听力 · 听对话选答案',
      stem: '13. What does the man want to do? （听力题，按记忆判断）',
      options: ['Find the post office.', 'Go to the hospital.', 'Take the bus.'],
      answer: 'A', points: 1.5, images: ['q11.png'],
    },
    {
      no: 14, kind: 'mc', section: 'A卷 · 听力 · 听对话选答案',
      stem: "14. What's the weather like now? （听力题，按记忆判断）",
      options: ['Sunny.', 'Rainy.', 'Windy.'],
      answer: 'B', points: 1.5, images: ['q11.png'],
    },
    {
      no: 15, kind: 'mc', section: 'A卷 · 听力 · 听对话选答案',
      stem: '15. What did Lily use to make her trousers? （听力题，按记忆判断）',
      options: ['A long dress.', 'An old coat.', 'A plastic bottle.'],
      answer: 'B', points: 1.5, images: ['q11.png'],
    },
    {
      no: 16, kind: 'mc', section: 'A卷 · 听力 · 听对话选答案',
      stem: '16. What does Michael like best? （听力题，按记忆判断）',
      options: ['The jacket.', 'The skirt.', 'The hat.'],
      answer: 'C', points: 1.5, images: ['q11.png'],
    },
    {
      no: 17, kind: 'mc', section: 'A卷 · 听力 · 听对话选答案',
      stem: '17. What will Ben probably be in the future? （听力题，按记忆判断）',
      options: ['An art teacher.', 'A shop keeper.', 'A fashion designer.'],
      answer: 'C', points: 1.5, images: ['q17.png'],
    },
    {
      no: 18, kind: 'mc', section: 'A卷 · 听力 · 听对话选答案',
      stem: '18. Why is Sally moving? （听力题，按记忆判断）',
      options: ['Her mother has a new job.', 'She hopes to become a manager.', 'She likes to study in another city.'],
      answer: 'A', points: 1.5, images: ['q17.png'],
    },
    {
      no: 19, kind: 'mc', section: 'A卷 · 听力 · 听对话选答案',
      stem: '19. What does Sally need to do before leaving? （听力题，按记忆判断）',
      options: ['Buy gifts.', 'Pack things.', 'Have a party.'],
      answer: 'B', points: 1.5, images: ['q17.png'],
    },
    {
      no: 20, kind: 'mc', section: 'A卷 · 听力 · 听对话选答案',
      stem: "20. What's the possible relationship between the two speakers? （听力题，按记忆判断）",
      options: ['Teacher and student.', 'Sister and brother.', 'Classmates.'],
      answer: 'C', points: 1.5, images: ['q17.png'],
    },
    // 四、听短文填表（5题 × 1分 = 5分）Q21-25 —— 主观（一空一词）
    {
      no: 21, kind: 'subjective', section: 'A卷 · 听力 · 听短文填空',
      title: '听短文，根据短文内容完成图表所缺信息（一空一词）',
      images: ['q21.png'],
      parts: [
        {
          q: '听短文，完成 7-day summer camp 信息表（听力题，按记忆判断，一空一词）。',
          blanks: [
            { label: '21. Dates: 3rd–9th ___', answer: 'July', points: 1 },
            { label: '22. Activities · 下午', answer: 'dancing', points: 1 },
            { label: '23. Visiting ___ in London', answer: 'museums', points: 1 },
            { label: '24. Cost', answer: '180', points: 1 },
            { label: '25. Requirements: you should be ___ to take the courses by parents', answer: 'allowed', points: 1 },
          ],
        },
      ],
    },

    // ============ A卷 第二部分 · 语言知识运用（40分）============
    // 五、完成短文 阅读选词填空（5题 × 2分 = 10分）Q26-30，选项 A-E
    {
      no: 26, kind: 'mc', section: 'A卷 · 完成短文（选词填空）',
      stem: '26. 阅读关于幸福/苏轼的短文，从方框中选出可填入空白处的最佳选项（A-E，每项只用一次）。',
      options: ['even though', 'full of', 'one of them', 'started a school', 'with patience'],
      answer: 'B', points: 2, images: ['q26.png'],
    },
    {
      no: 27, kind: 'mc', section: 'A卷 · 完成短文（选词填空）',
      stem: '27. 从方框中选出可填入空白处的最佳选项（A-E，每项只用一次）。',
      options: ['even though', 'full of', 'one of them', 'started a school', 'with patience'],
      answer: 'C', points: 2, images: ['q26.png'],
    },
    {
      no: 28, kind: 'mc', section: 'A卷 · 完成短文（选词填空）',
      stem: '28. 从方框中选出可填入空白处的最佳选项（A-E，每项只用一次）。',
      options: ['even though', 'full of', 'one of them', 'started a school', 'with patience'],
      answer: 'A', points: 2, images: ['q26.png'],
    },
    {
      no: 29, kind: 'mc', section: 'A卷 · 完成短文（选词填空）',
      stem: '29. 从方框中选出可填入空白处的最佳选项（A-E，每项只用一次）。',
      options: ['even though', 'full of', 'one of them', 'started a school', 'with patience'],
      answer: 'E', points: 2, images: ['q26.png'],
    },
    {
      no: 30, kind: 'mc', section: 'A卷 · 完成短文（选词填空）',
      stem: '30. 从方框中选出可填入空白处的最佳选项（A-E，每项只用一次）。',
      options: ['even though', 'full of', 'one of them', 'started a school', 'with patience'],
      answer: 'D', points: 2, images: ['q26.png'],
    },
    // 六、补全对话（5题 × 2分 = 10分）Q31-35，选项 A-E
    {
      no: 31, kind: 'mc', section: 'A卷 · 补全对话',
      stem: '31. 根据对话内容，从方框中选出适当的选项补全对话（word game 玩文字游戏，A-E 每项只用一次）。',
      options: ['Let me see.', 'Good guess, but no.', 'Here is the last one.', "That's really interesting.", 'You got it on the first try.'],
      answer: 'E', points: 2, images: ['q31.png'],
    },
    {
      no: 32, kind: 'mc', section: 'A卷 · 补全对话',
      stem: '32. 从方框中选出适当的选项补全对话（A-E 每项只用一次）。',
      options: ['Let me see.', 'Good guess, but no.', 'Here is the last one.', "That's really interesting.", 'You got it on the first try.'],
      answer: 'A', points: 2, images: ['q31.png'],
    },
    {
      no: 33, kind: 'mc', section: 'A卷 · 补全对话',
      stem: '33. 从方框中选出适当的选项补全对话（A-E 每项只用一次）。',
      options: ['Let me see.', 'Good guess, but no.', 'Here is the last one.', "That's really interesting.", 'You got it on the first try.'],
      answer: 'D', points: 2, images: ['q31.png'],
    },
    {
      no: 34, kind: 'mc', section: 'A卷 · 补全对话',
      stem: '34. 从方框中选出适当的选项补全对话（A-E 每项只用一次）。',
      options: ['Let me see.', 'Good guess, but no.', 'Here is the last one.', "That's really interesting.", 'You got it on the first try.'],
      answer: 'C', points: 2, images: ['q31.png'],
    },
    {
      no: 35, kind: 'mc', section: 'A卷 · 补全对话',
      stem: '35. 从方框中选出适当的选项补全对话（A-E 每项只用一次）。',
      options: ['Let me see.', 'Good guess, but no.', 'Here is the last one.', "That's really interesting.", 'You got it on the first try.'],
      answer: 'B', points: 2, images: ['q31.png'],
    },
    // 七、完形填空（10题 × 2分 = 20分）Q36-45，选项 A/B/C —— 关于雪豹摄影师/追梦
    {
      no: 36, kind: 'mc', section: 'A卷 · 完形填空',
      stem: '36. 完形填空（关于拍摄雪豹的摄影师与追梦故事）。',
      options: ['freezing', 'small', 'famous'],
      answer: 'A', points: 2, images: ['q36.png'],
    },
    {
      no: 37, kind: 'mc', section: 'A卷 · 完形填空',
      stem: '37. 完形填空。',
      options: ['month', 'moment', 'week'],
      answer: 'B', points: 2, images: ['q36.png'],
    },
    {
      no: 38, kind: 'mc', section: 'A卷 · 完形填空',
      stem: '38. 完形填空。',
      options: ['researcher', 'keeper', 'photographer'],
      answer: 'C', points: 2, images: ['q36.png'],
    },
    {
      no: 39, kind: 'mc', section: 'A卷 · 完形填空',
      stem: '39. 完形填空。',
      options: ['animals', 'plants', 'humans'],
      answer: 'A', points: 2, images: ['q36.png'],
    },
    {
      no: 40, kind: 'mc', section: 'A卷 · 完形填空',
      stem: '40. 完形填空。',
      options: ['fun', 'strange', 'easy'],
      answer: 'C', points: 2, images: ['q36.png'],
    },
    {
      no: 41, kind: 'mc', section: 'A卷 · 完形填空',
      stem: '41. 完形填空。',
      options: ['if', 'because', 'but'],
      answer: 'C', points: 2, images: ['q36.png'],
    },
    {
      no: 42, kind: 'mc', section: 'A卷 · 完形填空',
      stem: '42. 完形填空。',
      options: ['borrowed', 'sold', 'needed'],
      answer: 'B', points: 2, images: ['q36.png'],
    },
    {
      no: 43, kind: 'mc', section: 'A卷 · 完形填空',
      stem: '43. 完形填空。',
      options: ['first', 'next', 'last'],
      answer: 'A', points: 2, images: ['q36.png'],
    },
    {
      no: 44, kind: 'mc', section: 'A卷 · 完形填空',
      stem: '44. 完形填空。',
      options: ['beat', 'follow', 'praise'],
      answer: 'B', points: 2, images: ['q36.png'],
    },
    {
      no: 45, kind: 'mc', section: 'A卷 · 完形填空',
      stem: '45. 完形填空。',
      options: ['stronger', 'happier', 'younger'],
      answer: 'A', points: 2, images: ['q36.png'],
    },

    // ============ A卷 第三部分 · 阅读理解（15题 × 2分 = 30分）============
    // A篇（Q46-50）维也纳咖啡馆
    {
      no: 46, kind: 'mc', section: 'A卷 · 阅读理解 · A篇（维也纳咖啡馆）',
      stem: '46. Besides coffee, what are the coffee houses in Vienna famous for?',
      options: ['Free water.', 'Comfortable atmosphere.', 'Friendly waiters.'],
      answer: 'B', points: 2, images: ['q46.png'],
    },
    {
      no: 47, kind: 'mc', section: 'A卷 · 阅读理解 · A篇（维也纳咖啡馆）',
      stem: '47. Which coffee houses offer good service?',
      options: ['Café Vienna and Café 100.', 'Café 100 and Café Schokolade.', 'Café Vienna and Café Schokolade.'],
      answer: 'A', points: 2, images: ['q46.png'],
    },
    {
      no: 48, kind: 'mc', section: 'A卷 · 阅读理解 · A篇（维也纳咖啡馆）',
      stem: '48. How many advantages of Café 100 are mentioned in the text?',
      options: ['3.', '4.', '5.'],
      answer: 'C', points: 2, images: ['q46.png'],
    },
    {
      no: 49, kind: 'mc', section: 'A卷 · 阅读理解 · A篇（维也纳咖啡馆）',
      stem: '49. What is special about Café Schokolade?',
      options: ['The lovely building.', 'The nice food.', 'The standard service.'],
      answer: 'A', points: 2, images: ['q46.png'],
    },
    {
      no: 50, kind: 'mc', section: 'A卷 · 阅读理解 · A篇（维也纳咖啡馆）',
      stem: '50. Where is the text probably taken from?',
      options: ['A geography textbook.', 'A travel guidebook.', 'A coffee advertisement.'],
      answer: 'B', points: 2, images: ['q46.png'],
    },
    // B篇（Q51-55）古典音乐夏令营
    {
      no: 51, kind: 'mc', section: 'A卷 · 阅读理解 · B篇（古典音乐夏令营）',
      stem: '51. Which is closest in meaning to "a big speech" in Paragraph 1?',
      options: ['A daily dialogue.', 'A serious talk.', 'An interesting conversation.'],
      answer: 'B', points: 2, images: ['q51.png'],
    },
    {
      no: 52, kind: 'mc', section: 'A卷 · 阅读理解 · B篇（古典音乐夏令营）',
      stem: '52. Why did the writer feel the first day was scary?',
      options: ['The kids refused to talk with him.', 'Everyone had their favorite music.', 'He felt he was different from others.'],
      answer: 'C', points: 2, images: ['q51.png'],
    },
    {
      no: 53, kind: 'mc', section: 'A卷 · 阅读理解 · B篇（古典音乐夏令营）',
      stem: '53. Which word best describes the teacher?',
      options: ['Kind.', 'Polite.', 'Hard-working.'],
      answer: 'A', points: 2, images: ['q51.png'],
    },
    {
      no: 54, kind: 'mc', section: 'A卷 · 阅读理解 · B篇（古典音乐夏令营）',
      stem: '54. What made the kids accept the writer at last?',
      options: ["The parents' effort.", 'The common love for music.', 'The respect for each other.'],
      answer: 'B', points: 2, images: ['q51.png'],
    },
    {
      no: 55, kind: 'mc', section: 'A卷 · 阅读理解 · B篇（古典音乐夏令营）',
      stem: '55. What can be a suitable title for this text?',
      options: ['No music, no fun', 'Beauty in classical music', 'When Beethoven meets a remix'],
      answer: 'C', points: 2, images: ['q51.png'],
    },
    // C篇（Q56-60）AI 与雨林监听
    {
      no: 56, kind: 'mc', section: 'A卷 · 阅读理解 · C篇（AI 与雨林）',
      stem: '56. What is a healthy rainforest according to the text?',
      options: ['A quiet forest.', 'A forest with new species.', 'A forest full of wildlife sounds.'],
      answer: 'C', points: 2, images: ['q56.png'],
    },
    {
      no: 57, kind: 'mc', section: 'A卷 · 阅读理解 · C篇（AI 与雨林）',
      stem: '57. What does the underlined word "that" refer to in Paragraph 1?',
      options: ['Recording wildlife sounds.', 'Comparing different animal calls.', 'Checking forest health by listening.'],
      answer: 'C', points: 2, images: ['q56.png'],
    },
    {
      no: 58, kind: 'mc', section: 'A卷 · 阅读理解 · C篇（AI 与雨林）',
      stem: '58. What is the right order of the experiment? (a. Give information to train AI. b. Listen for wildlife in a virtual forest. c. Listen to real forests and tag each sound.)',
      options: ['a-b-c', 'b-c-a', 'c-a-b'],
      answer: 'B', points: 2, images: ['q56.png'],
    },
    {
      no: 59, kind: 'mc', section: 'A卷 · 阅读理解 · C篇（AI 与雨林）',
      stem: '59. How does AI help the scientists?',
      options: ['By dealing with recordings quickly.', "By remembering new species' sounds.", 'By inviting more people to care for forests.'],
      answer: 'A', points: 2, images: ['q56.png'],
    },
    {
      no: 60, kind: 'mc', section: 'A卷 · 阅读理解 · C篇（AI 与雨林）',
      stem: '60. What is the main idea of the text?',
      options: ['Forests are in danger now.', 'Helping forests is helping humans.', 'Humans together with AI protect forests.'],
      answer: 'C', points: 2, images: ['q56.png'],
    },

    // ============ B卷（50分）============
    // 一、短文填空 选词填空（10题 × 1分 = 10分）Q61-70 —— 主观（用所给词的正确形式）
    {
      no: 61, kind: 'subjective', section: 'B卷 · 短文填空（选词填空）',
      title: '短文填空 · 兵马俑（Terracotta Warriors）—— 从方框中选 10 词，用正确形式填入',
      images: ['q61.png'],
      parts: [
        {
          q: '从方框（army / be / challenge / die / discover / keep / little / much / sad / sudden / they / touch）选词，用正确形式填空，使短文通顺。',
          blanks: [
            { label: '61.', answer: 'death', points: 1 },
            { label: '62.', answer: 'were', points: 1 },
            { label: '63.', answer: 'Sadly', points: 1 },
            { label: '64.', answer: 'discovery', points: 1 },
            { label: '65.', answer: 'less', points: 1 },
            { label: '66.', answer: "army's", points: 1 },
            { label: '67.', answer: 'their', points: 1 },
            { label: '68.', answer: 'be kept', points: 1 },
            { label: '69.', answer: 'to touch', points: 1 },
            { label: '70.', answer: 'challenging', points: 1 },
          ],
        },
      ],
    },
    // 二、补全短文（5题 × 1分 = 5分）Q71-75 —— 主观（A-F 七选五补句，此处 6 选 5）
    {
      no: 71, kind: 'subjective', section: 'B卷 · 补全短文',
      title: '补全短文 · "How old is old?"（养老/对待老人）—— 从 A-F 中选 5 句补全',
      images: ['q71.png', 'q71-b.png'],
      parts: [
        {
          q: '根据短文内容，从 A-F 选项中选出 5 个适当选项补全短文（answer 为各空对应选项字母）。',
          blanks: [
            { label: '71.', answer: 'F', points: 1 },
            { label: '72.', answer: 'C', points: 1 },
            { label: '73.', answer: 'D', points: 1 },
            { label: '74.', answer: 'B', points: 1 },
            { label: '75.', answer: 'A', points: 1 },
          ],
        },
      ],
    },
    // 三、阅读表达 A. 完成图表（5题 × 2分 = 10分）Q76-80 —— 主观（每空不超过三个词）
    {
      no: 76, kind: 'subjective', section: 'B卷 · 阅读表达 · 完成图表',
      title: '完成图表 · 睡眠（Sleep）—— 根据短文完成图表，每空不超过三个词',
      images: ['q76.png', 'q76-b.png'],
      parts: [
        {
          q: '根据短文内容完成 "All about Sleep" 图表所缺信息（每空不超过三个词）。',
          blanks: [
            { label: '76. Why sleep matters: body get ___', answer: 'repaired', points: 2 },
            { label: '77. How ___ have changed', answer: 'sleep habits / sleeping habits', points: 2 },
            { label: '78. 15-17世纪记录显示人们一晚分 ___ 睡', answer: 'two periods', points: 2 },
            { label: '79. 工业革命时 knocker-uppers were ___ for the services', answer: 'paid', points: 2 },
            { label: '80. What you should do: create a proper sleep ___', answer: 'environment', points: 2 },
          ],
        },
      ],
    },
    // 三、阅读表达 B. 任务型阅读（5题 × 2分 = 10分）Q81-85 —— 主观（按要求回答问题）
    {
      no: 81, kind: 'subjective', section: 'B卷 · 阅读表达 · 任务型阅读',
      title: '任务型阅读 · "CALL A FRIEND AND TALK"（打电话/真实情感）—— 按要求回答问题',
      images: ['q81.png', 'q81-b.png'],
      parts: [
        {
          q: '根据短文内容，按要求回答问题（answer 为参考答案要点，言之成理即可）。',
          blanks: [
            { label: '81. How did the writer feel when receiving the text message?', answer: 'She felt unhappy.', points: 2 },
            { label: '82. Why do some people avoid calling according to the writer?', answer: 'Because they are scared to show or hear true feelings.', points: 2 },
            { label: '83. What does the writer suggest doing in Paragraph 3?', answer: 'Making a call and sharing true feelings with your friend.', points: 2 },
            { label: '84. Who would support the writer according to the comments?', answer: 'David and Abby.', points: 2 },
            { label: '85. Do you prefer to call or text your friend? Why? (Give one reason in your own words.)', answer: '言之成理即可（开放题）。', points: 2 },
          ],
        },
      ],
    },
    // 四、书面表达（15分）Q86 —— 主观（作文，整体估分）
    {
      no: 86, kind: 'subjective', section: 'B卷 · 书面表达',
      title: '书面表达（15分）· "Good Manners, Beautiful Parks"',
      images: ['q86.png'],
      parts: [
        {
          q: '书面表达：以 "Good Manners, Beautiful Parks" 为题写一篇征文稿（开头已给：Chengdu is developing into a park city.），词数 80 左右。要点：1. 阐述重要性；2. 提出两条建议并适当阐释；3. 发出号召。',
          blanks: [
            { label: '作文（整体自评：内容/结构/语言 80词左右，满分按要点完成度估分）', answer: '参考答案"略"。按内容是否含三个要点、语言是否通顺连贯整体估分。', points: 15 },
          ],
        },
      ],
    },
  ],
} satisfies Exam;

export default chengdu2026English;
