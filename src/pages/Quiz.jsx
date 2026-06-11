import { useState, useEffect } from "react";

function Quiz({ username, onQuizFinished }) {
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(60);
  const [loading, setLoading] = useState(true);

  // 1. Ambil data dari API atau Restore dari localStorage
  useEffect(() => {
    const savedQuiz = localStorage.getItem(`quiz_session_${username}`);

    if (savedQuiz) {
      const parsed = JSON.parse(savedQuiz);
      setQuestions(parsed.questions);
      setCurrentIdx(parsed.currentIdx);
      setAnswers(parsed.answers);
      setTimeLeft(parsed.timeLeft);
      setLoading(false);
    } else {
      fetch("https://opentdb.com/api.php?amount=10&type=multiple")
        .then((res) => res.json())
        .then((data) => {
          if (data.response_code === 0) {
            const formattedQuestions = data.results.map((q) => {
              const allOptions = [...q.incorrect_answers, q.correct_answer];
              const shuffledOptions = allOptions.sort(() => Math.random() - 0.5);
              return { ...q, options: shuffledOptions };
            });
            setQuestions(formattedQuestions);

            localStorage.setItem(
              `quiz_session_${username}`,
              JSON.stringify({
                questions: formattedQuestions,
                currentIdx: 0,
                answers: [],
                timeLeft: 60,
              })
            );
          }
          setLoading(false);
        })
        .catch((err) => {
          console.error("Gagal mengambil soal:", err);
          setLoading(false);
        });
    }
  }, [username]);

  // 2. Sinkronisasi Timer ke localStorage
  useEffect(() => {
    if (loading || questions.length === 0) return;

    if (timeLeft === 0) {
      handleFinishQuiz();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        const nextTime = prev - 1;
        const currentData = localStorage.getItem(`quiz_session_${username}`);
        if (currentData) {
          const parsed = JSON.parse(currentData);
          parsed.timeLeft = nextTime;
          localStorage.setItem(`quiz_session_${username}`, JSON.stringify(parsed));
        }
        return nextTime;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, loading, questions, username]);

  // 3. Fungsi pilih jawaban
  const handleSelectAnswer = (selectedAnswer) => {
    const currentQuestion = questions[currentIdx];
    const isCorrect = selectedAnswer === currentQuestion.correct_answer;

    const newAnswers = [
      ...answers,
      {
        question: currentQuestion.question,
        selected: selectedAnswer,
        correct: currentQuestion.correct_answer,
        isCorrect: isCorrect,
      },
    ];

    setAnswers(newAnswers);
    const nextIdx = currentIdx + 1;

    if (nextIdx < questions.length) {
      setCurrentIdx(nextIdx);
      const currentData = localStorage.getItem(`quiz_session_${username}`);
      if (currentData) {
        const parsed = JSON.parse(currentData);
        parsed.currentIdx = nextIdx;
        parsed.answers = newAnswers;
        localStorage.setItem(`quiz_session_${username}`, JSON.stringify(parsed));
      }
    } else {
      localStorage.removeItem(`quiz_session_${username}`);
      onQuizFinished(newAnswers, questions.length);
    }
  };

  const handleFinishQuiz = () => {
    localStorage.removeItem(`quiz_session_${username}`);
    onQuizFinished(answers, questions.length);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-slate-50 text-blue-600">
        <p className="text-xl font-semibold animate-pulse">Memuat/Melanjutkan soal kuis...</p>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="flex justify-center items-center h-screen bg-slate-50 text-slate-800">
        <p className="text-xl font-medium">Gagal memuat soal. Silakan refresh halaman.</p>
      </div>
    );
  }

  const currentQuestion = questions[currentIdx];

  return (
    <div className="flex flex-col items-center min-h-screen bg-slate-50 px-4 pt-12">
      {/* Progress dna Timer */}
      <div className="w-full max-w-2xl flex justify-between items-center mb-6 px-2">
        <span className="text-sm font-medium text-slate-600">
          Peserta: <strong className="text-slate-950">{username}</strong>{" "}
          <span className="text-xs text-slate-400 font-normal">(Auto-save 💾)</span>
        </span>
        <div className="flex gap-3">
          <span className="bg-blue-50 border border-blue-100 px-3 py-1 rounded-full text-sm font-bold text-blue-600 shadow-xs">
            ⏱️ {timeLeft}s
          </span>
          <span className="bg-slate-100 border border-slate-200 px-3 py-1 rounded-full text-sm font-bold text-slate-700 shadow-xs">
            Soal: {currentIdx + 1} / {questions.length}
          </span>
        </div>
      </div>

      {/* Card Soal Utama */}
      <div className="w-full max-w-2xl p-8 bg-white rounded-2xl border border-slate-200 shadow-md">
        <h3 
          className="text-xl font-bold text-slate-900 mb-8 leading-relaxed border-b border-slate-100 pb-4"
          dangerouslySetInnerHTML={{ __html: currentQuestion.question }}
        />

        {/* Pilihan Jawaban */}
        <div className="grid grid-cols-1 gap-4">
          {currentQuestion.options.map((option, idx) => (
            <button
              key={idx}
              onClick={() => handleSelectAnswer(option)}
              className="w-full py-4 px-6 text-left rounded-xl bg-white hover:bg-blue-50/50 border border-slate-200 hover:border-blue-500 text-slate-800 font-semibold transition duration-150 cursor-pointer text-sm md:text-base shadow-xs"
              dangerouslySetInnerHTML={{ __html: option }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Quiz;