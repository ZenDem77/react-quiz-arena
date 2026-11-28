import { useEffect, useRef } from 'react'

function optionClass(i, answer, correct) {
  if (answer === null)
    return 'cursor-pointer border-stone-300 hover:border-[#8B1C2C]'
  if (i === correct) return 'border-teal-600 bg-teal-50'
  if (i === answer) return 'border-red-500 bg-red-50'
  return 'border-stone-200 opacity-50'
}

function Question({ question, answer, isLast, hidden, fiftyUsed, dispatch }) {
  const nextRef = useRef(null)

  useEffect(() => {
    if (answer !== null) nextRef.current.focus()
  }, [answer])

  useEffect(() => {
    function handleKey(e) {
      const n = Number(e.key)
      if (
        answer === null &&
        n >= 1 &&
        n <= 4 &&
        !hidden.includes(n - 1)
      ) {
        dispatch({ type: 'answer', option: n - 1 })
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [answer, hidden, dispatch])

  let nextLabel = 'Next'
  if (isLast) nextLabel = 'Finish'

  return (
    <div className="rounded-xl bg-white p-6 shadow">
      <p className="mb-1 text-sm font-semibold uppercase tracking-wide text-[#8B1C2C]">
        {question.topic}
      </p>
      <h2 className="mb-5 text-xl font-semibold">{question.question}</h2>
      <div className="flex flex-col gap-3">
        {question.options.map((option, i) =>
          !hidden.includes(i) ? (
            <button
              key={option}
              type="button"
              disabled={answer !== null}
              onClick={() => dispatch({ type: 'answer', option: i })}
              className={
                'rounded-lg border-2 px-4 py-3 text-left ' +
                optionClass(i, answer, question.answer)
              }
            >
              <span className="mr-2 font-mono text-sm font-semibold text-stone-400">
                {i + 1}
              </span>
              {option}
            </button>
          ) : null,
        )}
      </div>
      {answer === null && !fiftyUsed && (
        <button
          type="button"
          onClick={() => dispatch({ type: 'fifty' })}
          className="mt-5 cursor-pointer rounded-lg border-2 border-[#8B1C2C] px-4 py-2 font-semibold text-[#8B1C2C]"
        >
          50/50
        </button>
      )}
      {answer !== null && (
        <button
          ref={nextRef}
          type="button"
          onClick={() => dispatch({ type: 'next' })}
          className="mt-5 w-full cursor-pointer rounded-lg bg-[#8B1C2C] py-3 font-semibold text-white hover:bg-[#6E1522]"
        >
          {nextLabel}
        </button>
      )}
    </div>
  )
}

export default Question