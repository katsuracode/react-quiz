import type { ActionType } from '../App'

type NextButtonProps = {
  dispatch: React.Dispatch<ActionType>
  answer: number | null
  index: number
  numQuestions: number
}

const NextButton = ({
  dispatch,
  answer,
  index,
  numQuestions,
}: NextButtonProps) => {
  if (answer === null) return null

  if (index < numQuestions - 1)
    return (
      <button
        className="btn btn-ui"
        onClick={() => dispatch({ type: 'NEXT_QUESTION' })}
      >
        Next
      </button>
    )

  if (index === numQuestions - 1)
    return (
      <button
        className="btn btn-ui"
        onClick={() => dispatch({ type: 'FINISH' })}
      >
        Finish
      </button>
    )
}

export default NextButton
