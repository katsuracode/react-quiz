import { useEffect, useReducer } from 'react'
import Error from './components/Error'
import FinishScreen from './components/FinishScreen'
import Footer from './components/Footer'
import Header from './components/Header'
import Loader from './components/Loader'
import Main from './components/Main'
import NextButton from './components/NextButton'
import Progress from './components/Progress'
import Question from './components/Question'
import StartScreen from './components/StartScreen'
import Timer from './components/Timer'

const QUESTION_SECS = 0

export type Question = {
  question: string
  options: string[]
  correctOption: number
  points: number
}

type State = {
  questions: Question[]
  status: 'loading' | 'ready' | 'active' | 'finished' | 'error' | 'timer'
  error: string | null
  index: number
  answer: number | null
  points: number
  highScore: number
  secondsRemaining: number
}

export type ActionType =
  | { type: 'DATA_LOADED'; payload: Question[] }
  | { type: 'DATA_FAILED'; payload: string }
  | { type: 'START' }
  | { type: 'NEW_ANSWER'; payload: number }
  | { type: 'NEXT_QUESTION' }
  | { type: 'FINISH' }
  | { type: 'RESTART' }
  | { type: 'LOADING' }
  | { type: 'TICK' }

const initialState: State = {
  questions: [],
  status: 'loading', // loading, error, ready, active, finished
  error: null,
  index: 0,
  answer: null,
  points: 0,
  highScore: 0,
  secondsRemaining: 0,
}

const reducer = (state: State, action: ActionType): State => {
  const question = state.questions.at(state.index)

  switch (action.type) {
    case 'DATA_LOADED':
      return {
        ...state,
        questions: action.payload,
        status: 'ready',
      }
    case 'START':
      return {
        ...state,
        status: 'active',
        secondsRemaining: state.questions.length * QUESTION_SECS,
      }
    case 'NEW_ANSWER':
      return {
        ...state,
        answer: action.payload,
        points:
          action.payload === question?.correctOption
            ? state.points + question.points
            : state.points,
      }
    case 'NEXT_QUESTION':
      return {
        ...state,
        index: state.index + 1,
        answer: null,
      }

    case 'FINISH':
      return {
        ...state,
        status: 'finished',
        highScore:
          state.points > state.highScore ? state.points : state.highScore,
      }
    case 'RESTART':
      return {
        ...initialState,
        questions: state.questions,
        status: 'ready',
      }
    case 'DATA_FAILED':
      return {
        ...state,
        status: 'error',
      }
    case 'TICK':
      return {
        ...state,
        secondsRemaining: state.secondsRemaining - 1,
        status: state.secondsRemaining === 0 ? 'finished' : state.status,
      }
    default:
      throw `Unknown action type: ${action.type}`
  }
}

const App = () => {
  const [
    { questions, status, index, answer, points, highScore, secondsRemaining },
    dispatch,
  ] = useReducer(reducer, initialState)

  const numQuestions = questions.length
  const maxPossiblePoints = questions.reduce(
    (prev, cur) => prev + cur.points,
    0,
  )

  useEffect(() => {
    fetch('http://localhost:8181/questions')
      .then((res) => res.json())
      .then((data) => dispatch({ type: 'DATA_LOADED', payload: data }))
      .catch((err) => dispatch({ type: 'DATA_FAILED', payload: err }))
  }, [])

  return (
    <div className="app">
      <Header />

      <Main>
        {status === 'loading' && <Loader />}
        {status === 'error' && <Error />}
        {status === 'ready' && (
          <StartScreen numQuestions={numQuestions} dispatch={dispatch} />
        )}
        {status === 'active' && (
          <>
            <Progress
              index={index}
              numQuestion={numQuestions}
              points={points}
              maxPossiblePoints={maxPossiblePoints}
              answer={answer}
            />{' '}
            <Question
              question={questions[index]}
              dispatch={dispatch}
              answer={answer}
            />
            <Footer>
              {' '}
              <Timer dispatch={dispatch} secondsRemaining={secondsRemaining} />
              <NextButton
                dispatch={dispatch}
                answer={answer}
                index={index}
                numQuestions={numQuestions}
              />
            </Footer>
          </>
        )}
        {status === 'finished' && (
          <FinishScreen
            dispatch={dispatch}
            points={points}
            maxPossiblePoints={maxPossiblePoints}
            highScore={highScore}
          />
        )}
      </Main>
    </div>
  )
}

export default App
