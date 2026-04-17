import type { ActionType, Question } from '../App'

type OptionsProps = {
  question: Question
  dispatch: React.Dispatch<ActionType>
  answer: number | null
}

const Options = ({ question, dispatch, answer }: OptionsProps) => {
  const hasAnswered = answer !== null

  return (
    <div className="options">
      {question.options.map((option, index) => (
        <button
          className={`btn btn-option ${index === answer ? 'answer' : ''} ${hasAnswered ? (index === question.correctOption ? 'correct' : 'wrong') : ''}`}
          key={option}
          disabled={hasAnswered}
          onClick={() => dispatch({ type: 'NEW_ANSWER', payload: index })}
        >
          {option}
        </button>
      ))}
    </div>
  )
}

export default Options
