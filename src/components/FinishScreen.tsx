import type { ActionType } from '../App'

type FinishScreenProps = {
  dispatch: React.Dispatch<ActionType>
  points: number
  maxPossiblePoints: number
  highScore: number
}

const FinishScreen = ({
  dispatch,
  points,
  maxPossiblePoints,
  highScore,
}: FinishScreenProps) => {
  const percentage = (points / maxPossiblePoints) * 100

  let emoji

  if (percentage === 100) emoji = '🥇'
  if (percentage >= 80 && percentage < 100) emoji = '🎉'
  if (percentage >= 50 && percentage < 80) emoji = '☺️'
  if (percentage >= 0 && percentage < 50) emoji = '😖'
  if (percentage === 0) emoji = '🖕'

  return (
    <>
      {' '}
      <p className="result">
        <span>{emoji}</span>You scored <strong>{points}</strong> out of{' '}
        {maxPossiblePoints} ({Math.ceil(percentage)}%)
      </p>
      <p className="highscore">(High Score: {highScore} points)</p>
      <button
        className="btn btn-ui"
        onClick={() => dispatch({ type: 'RESTART' })}
      >
        Restart quiz
      </button>
    </>
  )
}

export default FinishScreen
