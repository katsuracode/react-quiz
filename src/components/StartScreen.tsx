import type { ActionType } from '../App'

type StartScreenProps = {
  numQuestions: number
  dispatch: (action: ActionType) => void
}

const StartScreen = ({ numQuestions, dispatch }: StartScreenProps) => {
  return (
    <div className="start">
      <h2>Welcome to The React Quiz!</h2>
      <h3>{numQuestions} questions to test your React mastery</h3>
      <button
        className="btn btn-ui"
        onClick={() => dispatch({ type: 'START' })}
      >
        Let's start
      </button>
    </div>
  )
}

export default StartScreen
