import React, { useEffect } from 'react'
import QuizStart from './QuizStart'
import ProgressBar from './ProgressBar'
import Timer from './Timer'
import Questions from './Questions'
import Results from './Results'
import { useDispatch, useSelector } from 'react-redux'
import { setQuestions } from '../store/quizSlice'
import { sampleQuestions } from '../data/questions'

const Quiz = () => {
    const dispatch = useDispatch();
    //load the questions

    useEffect(() => {
  // Shuffle (Fisher-Yates)
  const shuffled = [...sampleQuestions].sort(() => 0.5 - Math.random());

  // Pick first 20
  const selected = shuffled.slice(0, 20);

  dispatch(setQuestions(selected));
}, [dispatch]);

    const { questions, currentQuestionIndex, isQuizCompleted, isTimerActive, answers } = useSelector((state) => state.quiz);
    //loading quiz
    if (questions.length === 0) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto">

                    </div>
                    <p className="mt-4  text-gray-600">Loading Quiz...</p>
                </div>
            </div>
        );
    }
    //quiz completed
    if (isQuizCompleted) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8 px-4">
                <Results />
            </div>
        )
    }
    // QuizStart
    if (!isTimerActive && answers.length === 0) {
        
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8 px-4">
                <QuizStart />
            </div>
        );
    }
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-4 px-4">
            <div className="max-w-4xl mx-auto mb-4">
                <div className="bg-white rounded-xl shadow-lg p-6">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
                        <div className="flex-1">
                            <ProgressBar current = {currentQuestionIndex + 1} total= {questions.length}/>
                        </div>
                        <div className="md:ml-6">
                            <Timer />
                        </div>
                    </div>
                </div>
            </div>
            <Questions />
        </div>
    )
}


export default Quiz