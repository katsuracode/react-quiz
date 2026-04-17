import type React from 'react'
import type { ActionType } from '../App'
import { useEffect } from 'react'

type TimerProps = {
  dispatch: React.Dispatch<ActionType>
  secondsRemaining: number
}

const Timer = ({ dispatch, secondsRemaining }: TimerProps) => {
  const mins = Math.floor(secondsRemaining / 60)
  const seconds = secondsRemaining % 60

  useEffect(() => {
    const id = setInterval(() => {
      dispatch({ type: 'TICK' })
    }, 1000)

    return () => clearInterval(id)
  }, [dispatch])

  return (
    <div className="timer">
      {mins}:{seconds}
    </div>
  )
}

export default Timer
