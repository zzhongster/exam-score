import { useParams, Link } from 'react-router-dom';
import type { Exam, McQuestion, SubjectiveQuestion as SubjectiveQ } from '../types/exam';
import { getExamById } from '../data';
import { useExamState } from '../hooks/useExamState';
import { score, examMaxScores, countGradableItems } from '../lib/scoring';
import ScoreBar from '../components/ScoreBar';
import McQuestionCard from '../components/McQuestionCard';
import McGroupCard from '../components/McGroupCard';
import SubjectiveQuestion from '../components/SubjectiveQuestion';
import ResultCard from '../components/ResultCard';
import ScreenshotToggle from '../components/ScreenshotToggle';

// 把连续且 images 相同的选择题归为"题组"（一图/一篇多题，如听力选图、完形、阅读）
function groupMc(qs: McQuestion[]): McQuestion[][] {
  const groups: McQuestion[][] = [];
  const key = (q: McQuestion) => (q.images?.length ? q.images.join('|') : '');
  for (const q of qs) {
    const last = groups[groups.length - 1];
    if (last && key(q) !== '' && key(q) === key(last[0])) last.push(q);
    else groups.push([q]);
  }
  return groups;
}

// 区块小标题（第Ⅰ卷 / 第Ⅱ卷 / 结果）
function SectionHead({ tag, title, pt }: { tag: string; title: string; pt?: string }) {
  return (
    <div className="mx-0.5 mb-3 mt-6 flex items-center gap-2.5">
      <span className="rounded-md bg-ink px-2 py-[3px] text-xs font-bold tracking-wide text-white">
        {tag}
      </span>
      <h2 className="text-[17px] font-extrabold">{title}</h2>
      {pt && <span className="ml-auto text-xs font-semibold text-ink-soft">{pt}</span>}
    </div>
  );
}

function ExamView({ exam }: { exam: Exam }) {
  const { state, selectMc, toggleJudge, setPoints, reset } = useExamState(exam);
  const result = score(exam, state);
  const max = examMaxScores(exam);
  const gradable = countGradableItems(exam);

  const mcQuestions = exam.questions.filter((q): q is McQuestion => q.kind === 'mc');
  const subjectiveQuestions = exam.questions.filter(
    (q): q is SubjectiveQ => q.kind === 'subjective',
  );

  const handleReset = () => {
    reset();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="pb-12">
      <ScoreBar
        total={result.total}
        totalScore={exam.totalScore}
        mcScore={result.mcScore}
        mcMax={max.mc}
        subjectiveScore={result.subjectiveScore}
        subjectiveMax={max.subjective}
        answered={result.answered}
        gradable={gradable.total}
      />

      <div className="mx-auto max-w-[600px] px-3.5">
        <div className="mt-3.5 flex items-center justify-between">
          <Link to="/" className="text-sm font-semibold text-accent hover:underline">
            ← 全部卷子
          </Link>
          <span className="text-sm text-ink-soft">{exam.title}</span>
        </div>

        <div className="mt-3.5 rounded-2xl border border-line bg-card px-4 py-3.5 text-[13.5px] leading-relaxed text-[#475569] shadow-card">
          📋 <b className="text-ink">怎么用：</b>
          选择题显示题干和选项，点你当时选的那个，自动判对错；主观题显示题目和标准答案，对照后点「对 /
          错」。每空分值可直接改，总分实时更新。结果<b className="text-ink">仅供参考</b>。
        </div>

        {mcQuestions.length > 0 && (
          <>
            <SectionHead
              tag="第Ⅰ卷"
              title="选择题"
              pt={`${mcQuestions.length}题 · 共${max.mc}分`}
            />
            <div className="flex flex-col gap-3">
              {groupMc(mcQuestions).map((grp) =>
                grp.length >= 2 ? (
                  <McGroupCard
                    key={grp[0].no}
                    questions={grp}
                    examId={exam.id}
                    picks={state.mc}
                    onPick={selectMc}
                  />
                ) : (
                  <McQuestionCard
                    key={grp[0].no}
                    question={grp[0]}
                    examId={exam.id}
                    picked={state.mc[grp[0].no]}
                    onPick={selectMc}
                  />
                ),
              )}
            </div>
          </>
        )}

        {subjectiveQuestions.length > 0 && (
          <>
            <SectionHead tag="第Ⅱ卷" title="主观题" pt={`共${max.subjective}分`} />
            {subjectiveQuestions.map((q) => (
              <SubjectiveQuestion
                key={q.no}
                question={q}
                examId={exam.id}
                score={result.byQuestion[q.no] ?? 0}
                judge={state.judge}
                points={state.points}
                onJudge={toggleJudge}
                onPoints={setPoints}
              />
            ))}
          </>
        )}

        <SectionHead tag="结果" title="估分结果" />
        <ResultCard
          exam={exam}
          result={result}
          mcMax={max.mc}
          subjectiveMax={max.subjective}
          onReset={handleReset}
        />

        {exam.answerImages && exam.answerImages.length > 0 && (
          <>
            <SectionHead tag="答案" title="参考答案" />
            <div className="rounded-2xl border border-line bg-card p-3.5 shadow-card">
              <p className="text-sm text-ink-soft">
                官方参考答案。题目与答案由 AI 视觉识别录入，如有出入请以此截图为准。
              </p>
              <ScreenshotToggle images={exam.answerImages} examId={exam.id} label="参考答案" />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// 答题估分页（CLAUDE.md §7.2）：单页滚动，三段 = 选择题 / 主观题 / 结果。
export default function ExamPage() {
  const { id } = useParams();
  const exam = id ? getExamById(id) : undefined;

  if (!exam) {
    return (
      <main className="mx-auto max-w-[600px] px-4 py-8">
        <p>没找到这套卷子。</p>
        <Link to="/" className="text-accent hover:underline">
          ← 回首页
        </Link>
      </main>
    );
  }

  return <ExamView exam={exam} />;
}
