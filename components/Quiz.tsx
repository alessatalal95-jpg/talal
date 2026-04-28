'use client';
import { useState, useMemo } from 'react';
import { questions } from '@/lib/questions';
import { useApp } from '@/context/AppContext';
import { translations } from '@/lib/i18n';

type Screen = 'start' | 'quiz' | 'result';
interface UserAnswer { q: string; correct: boolean; chosen: string; correctAns: string }

const LETTERS = ['A', 'B', 'C', 'D'];

function shuffleWithCorrect(ans: number) {
  const order = [0, 1, 2, 3].sort(() => Math.random() - 0.5);
  const newCorrect = order.indexOf(ans);
  return { order, newCorrect };
}

export default function Quiz() {
  const { lang } = useApp();
  const t = translations[lang];
  const isRtl = lang === 'ar';

  const [screen,      setScreen]      = useState<Screen>('start');
  const [current,     setCurrent]     = useState(0);
  const [score,       setScore]       = useState(0);
  const [wrongCount,  setWrongCount]  = useState(0);
  const [answered,    setAnswered]    = useState(false);
  const [chosenIdx,   setChosenIdx]   = useState<number | null>(null);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);

  // Stable shuffle per question index
  const shuffles = useMemo(() =>
    questions.map(q => shuffleWithCorrect(q.ans)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [screen] // re-shuffle on each game start
  );

  const q          = questions[current];
  const ql         = q[lang];
  const { order, newCorrect } = shuffles[current] ?? { order: [0,1,2,3], newCorrect: 0 };
  const shuffledOpts = order.map(i => ql.opts[i]);

  function startGame() {
    setCurrent(0); setScore(0); setWrongCount(0);
    setAnswered(false); setChosenIdx(null); setUserAnswers([]);
    setScreen('quiz');
  }

  function selectAnswer(dispIdx: number) {
    if (answered) return;
    setAnswered(true);
    setChosenIdx(dispIdx);
    const isCorrect = dispIdx === newCorrect;
    if (isCorrect) setScore(s => s + 1);
    else           setWrongCount(w => w + 1);
    setUserAnswers(prev => [...prev, {
      q:          ql.q,
      correct:    isCorrect,
      chosen:     shuffledOpts[dispIdx],
      correctAns: ql.opts[q.ans],
    }]);
  }

  function nextQuestion() {
    if (current + 1 < questions.length) {
      setCurrent(c => c + 1);
      setAnswered(false);
      setChosenIdx(null);
    } else {
      setScreen('result');
    }
  }

  const pct = (current / questions.length) * 100;
  const finalPct = score / questions.length;
  const resultMsg =
    finalPct === 1   ? t.results.perfect :
    finalPct >= 0.8  ? t.results.great   :
    finalPct >= 0.6  ? t.results.good    :
    finalPct >= 0.4  ? t.results.ok      : t.results.start;

  // ── START SCREEN ────────────────────────────────────────────
  if (screen === 'start') return (
    <div className="mt-4 max-w-xl mx-auto animate-fade-up">
      <div className={`text-center mb-4 ${isRtl ? 'font-amiri' : ''}`}>
        <h1 className="font-cinzel text-kw-gold text-3xl font-bold tracking-[3px] drop-shadow-lg">
          {t.startTitle}
        </h1>
        <div className="font-amiri text-kw-sand/70 text-lg mt-1">{t.subtitle}</div>
        <div className="text-kw-gold/40 tracking-[6px] mt-2 text-base">◆ ◈ ◆</div>
      </div>

      <div className="card-glass p-7">
        {/* Mini Kuwait flag */}
        <div className="w-[110px] h-[66px] mx-auto mb-5 rounded overflow-hidden relative shadow-xl flex flex-col"
          style={{ border: '1px solid rgba(200,168,75,.3)' }}>
          <div className="flex-1 bg-kw-green" />
          <div className="flex-1 bg-white" />
          <div className="flex-1 bg-kw-red" />
          <div className="absolute left-0 inset-y-0 w-[30px] bg-black"
            style={{ clipPath: 'polygon(0 0,100% 20%,100% 80%,0 100%)' }} />
        </div>

        <div className="grid grid-cols-3 gap-3 mb-5">
          {[
            { v: '15',  l: t.questions },
            { v: '🏆',  l: t.scored    },
            { v: '🇰🇼', l: t.kuwait   },
          ].map(({ v, l }) => (
            <div key={l} className="text-center rounded-xl py-3"
              style={{ background:'rgba(255,255,255,.05)', border:'1px solid rgba(200,168,75,.18)' }}>
              <div className="text-xl text-kw-gold">{v}</div>
              <div className={`text-[10px] text-white/50 mt-1 tracking-widest ${isRtl ? 'font-amiri text-sm' : 'font-cinzel'}`}>{l}</div>
            </div>
          ))}
        </div>

        <p className={`text-center text-sm text-white/50 mb-1 leading-relaxed ${isRtl ? 'font-amiri text-base' : ''}`}>
          {t.startSub}
        </p>
        <p className="text-center text-xs text-kw-gold/70 mb-5">{t.cursorNote}</p>

        <button onClick={startGame} className="btn-gold w-full py-4 rounded-xl text-base">
          {t.beginBtn}
        </button>
      </div>
    </div>
  );

  // ── RESULT SCREEN ───────────────────────────────────────────
  if (screen === 'result') return (
    <div className="mt-4 max-w-xl mx-auto animate-fade-up">
      <div className="text-center mb-4">
        <h2 className="font-cinzel text-kw-gold text-2xl tracking-[3px]">{t.quizComplete}</h2>
        <div className="text-kw-gold/40 tracking-[6px] mt-1">◆ ◈ ◆</div>
      </div>

      <div className="card-glass p-7">
        {/* Score circle */}
        <div className="w-32 h-32 rounded-full mx-auto mb-5 flex flex-col items-center justify-center"
          style={{ border:'3px solid #C8A84B', background:'rgba(200,168,75,.1)', boxShadow:'0 0 40px rgba(200,168,75,.3)' }}>
          <span className="font-cinzel text-kw-gold text-4xl font-bold">{score}</span>
          <span className="text-white/50 text-xs">{t.outOf(questions.length)}</span>
        </div>

        <div className={`text-center text-xl text-kw-sand mb-1 ${isRtl ? 'font-amiri' : ''}`}>{resultMsg[0]}</div>
        <div className={`text-center text-sm text-white/50 mb-5 ${isRtl ? 'font-amiri' : ''}`}>{resultMsg[1]}</div>

        {/* Review */}
        <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1 mb-5">
          {userAnswers.map((a, i) => (
            <div key={i} className={`rounded-xl p-3 ${isRtl ? 'text-right' : ''}`}
              style={a.correct
                ? { background:'rgba(0,122,61,.12)', borderLeft: isRtl ? 'none' : '3px solid #007A3D', borderRight: isRtl ? '3px solid #007A3D' : 'none' }
                : { background:'rgba(206,17,38,.08)',  borderLeft: isRtl ? 'none' : '3px solid #CE1126', borderRight: isRtl ? '3px solid #CE1126' : 'none' }
              }>
              <div className={`text-xs text-white/70 mb-1 ${isRtl ? 'font-amiri text-sm' : ''}`}>{i+1}. {a.q}</div>
              <div className={`text-xs ${a.correct ? 'text-green-400' : 'text-red-400'} ${isRtl ? 'font-amiri text-sm' : ''}`}>
                {a.correct
                  ? `✓ ${a.correctAns}`
                  : `✗ ${a.chosen} → `}
                {!a.correct && <span className="text-kw-gold">{a.correctAns}</span>}
              </div>
            </div>
          ))}
        </div>

        <button onClick={startGame} className="btn-red w-full py-3 rounded-xl text-sm">
          {t.playAgainBtn}
        </button>
      </div>
    </div>
  );

  // ── QUIZ SCREEN ─────────────────────────────────────────────
  return (
    <div className="mt-4 max-w-xl mx-auto">
      {/* Header */}
      <div className="text-center mb-3">
        <h2 className={`font-cinzel text-kw-gold text-2xl tracking-[3px] ${isRtl ? 'font-amiri text-3xl' : ''}`}>
          {t.brand}
        </h2>
        <div className="text-kw-gold/40 tracking-[6px] mt-0.5 text-sm">◆ ◈ ◆</div>
      </div>

      <div className="card-glass p-6 animate-fade-up">
        {/* Progress bar */}
        <div className="flex items-center gap-3 mb-4">
          <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background:'rgba(255,255,255,.08)' }}>
            <div className="h-full rounded-full progress-fill"
              style={{ width:`${pct}%`, background:'linear-gradient(90deg,#007A3D,#C8A84B)' }} />
          </div>
          <span className="text-kw-gold text-xs font-cinzel whitespace-nowrap">{current+1} / {questions.length}</span>
        </div>

        {/* Score row */}
        <div className="flex justify-center gap-6 mb-4">
          {[
            { v: score,                       l: t.correctLabel },
            { v: wrongCount,                  l: t.wrongLabel   },
            { v: questions.length - current,  l: t.leftLabel    },
          ].map(({ v, l }) => (
            <div key={l} className="text-center">
              <div className="font-cinzel text-kw-gold text-2xl font-bold">{v}</div>
              <div className={`text-[10px] text-white/40 tracking-widest ${isRtl ? 'font-amiri text-xs' : ''}`}>{l}</div>
            </div>
          ))}
        </div>

        {/* Question number */}
        <div className={`text-[11px] text-kw-gold/70 tracking-widest mb-2 ${isRtl ? 'font-amiri text-right text-sm' : 'font-cinzel'}`}>
          {t.questionOf(current + 1, questions.length)}
        </div>

        {/* Question text */}
        <p className={`text-white text-base leading-relaxed mb-5 ${isRtl ? 'font-amiri text-right text-xl' : ''}`}>
          {ql.q}
        </p>

        {/* Options grid */}
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-2">
          {shuffledOpts.map((opt, di) => {
            const isChosen  = chosenIdx === di;
            const isCorrect = di === newCorrect;
            let cls = 'option-btn';
            if (answered) {
              if (isCorrect)               cls += ' correct';
              else if (isChosen && !isCorrect) cls += ' wrong';
            }
            return (
              <button
                key={di}
                className={cls}
                disabled={answered}
                onClick={() => selectAnswer(di)}
              >
                <span className="inline-flex items-center justify-center w-5 h-5 rounded-full text-[11px] font-cinzel font-bold mr-2 flex-shrink-0"
                  style={{ background:'rgba(200,168,75,.18)', color:'#C8A84B' }}>
                  {LETTERS[di]}
                </span>
                <span className={isRtl ? 'font-amiri text-base' : ''}>{opt}</span>
              </button>
            );
          })}
        </div>

        {/* Feedback */}
        {answered && (
          <div className={`mt-4 p-3.5 rounded-xl text-sm leading-relaxed animate-fade-up ${
            chosenIdx === newCorrect
              ? 'bg-green-900/20 border border-green-700 text-green-300'
              : 'bg-red-900/15 border border-red-700 text-red-300'
          }`}>
            <span className={isRtl ? 'font-amiri text-base' : ''}>
              {chosenIdx === newCorrect ? '✓ ' : `✗ ${ql.opts[q.ans]} — `}
              {ql.fact}
            </span>
          </div>
        )}

        {/* Next button */}
        {answered && (
          <button onClick={nextQuestion} className="btn-gold w-full py-3.5 rounded-xl mt-4 text-sm animate-fade-up">
            {current < questions.length - 1 ? t.nextBtn : t.resultsBtn}
          </button>
        )}
      </div>
    </div>
  );
}
