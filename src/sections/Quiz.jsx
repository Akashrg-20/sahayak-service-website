import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, RotateCcw, Check } from 'lucide-react';
import { quiz } from '../data/quiz';

export default function Quiz() {
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const total = quiz.questions.length;
  const finished = step >= total;
  const q = quiz.questions[step];

  const choose = (idx) => {
    if (picked !== null) return;
    setPicked(idx);
    setScore((s) => s + q.options[idx].points);
  };
  const next = () => { setPicked(null); setStep((s) => s + 1); };
  const restart = () => { setPicked(null); setScore(0); setStep(0); };
  const result = quiz.results.find((r) => score <= r.max) || quiz.results[quiz.results.length - 1];

  return (
    <section className="section section--dark" id="quiz">
      <div className="container quiz">
        <div className="section__head" data-reveal>
          <p className="eyebrow">Try it</p>
          <h2>{quiz.title}</h2>
          <p className="lead">{quiz.intro}</p>
        </div>
        <div className="quiz__box" data-reveal>
          <div className="quiz__progress" aria-hidden="true">
            {quiz.questions.map((_, i) => <span key={i} className={i < step || (i === step && picked !== null) ? 'done' : ''} />)}
          </div>
          <AnimatePresence mode="wait">
            {!finished ? (
              <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.25 }}>
                <p className="quiz__count">Question {step + 1} of {total}</p>
                <p className="quiz__prompt">{q.prompt}</p>
                <div className="quiz__options">
                  {q.options.map((o, i) => (
                    <button
                      key={o.text}
                      className={`quiz__option${picked === i ? ' chosen' : ''}${picked !== null && picked !== i ? ' faded' : ''}`}
                      disabled={picked !== null}
                      onClick={() => choose(i)}
                    >
                      <span>{o.text}</span>
                      {picked === i && <Check size={18} aria-hidden="true" />}
                    </button>
                  ))}
                </div>
                {picked !== null && (
                  <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} aria-live="polite">
                    <p className="quiz__feedback">{q.options[picked].feedback}</p>
                    <button className="quiz__next" onClick={next}>
                      {step + 1 === total ? 'See result' : 'Next question'} <ArrowRight size={18} aria-hidden="true" />
                    </button>
                  </motion.div>
                )}
              </motion.div>
            ) : (
              <motion.div key="result" className="quiz__result" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} aria-live="polite">
                <p className="quiz__count">Your result</p>
                <h3>{result.title}</h3>
                <p>{result.text}</p>
                <button className="quiz__restart" onClick={restart}><RotateCcw size={16} aria-hidden="true" /> Try again</button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
