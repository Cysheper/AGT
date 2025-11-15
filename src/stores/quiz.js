import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useQuizStore = defineStore('quiz', () => {
  const questions = ref([])
  const currentIndex = ref(0)
  const userAnswers = ref([])
  const startTime = ref(null)
  const endTime = ref(null)

  const currentQuestion = computed(() => questions.value[currentIndex.value])
  const totalQuestions = computed(() => questions.value.length)
  const progress = computed(() => 
    totalQuestions.value > 0 ? ((currentIndex.value + 1) / totalQuestions.value) * 100 : 0
  )

  // 加载题目
  async function loadQuestions() {
    try {
      const response = await fetch('/questions/questions.json')
      const data = await response.json()
      questions.value = data.questions || []
      currentIndex.value = 0
      userAnswers.value = []
      startTime.value = new Date().toISOString()
      endTime.value = null
    } catch (error) {
      console.error('加载题目失败:', error)
      throw error
    }
  }

  // 提交答案
  function submitAnswer(answer) {
    userAnswers.value.push({
      questionId: currentQuestion.value.id,
      userAnswer: answer,
      correctAnswer: currentQuestion.value.answer,
      isCorrect: answer === currentQuestion.value.answer,
      category: currentQuestion.value.category,
      difficulty: currentQuestion.value.difficulty
    })
  }

  // 下一题
  function nextQuestion() {
    if (currentIndex.value < totalQuestions.value - 1) {
      currentIndex.value++
      return true
    }
    return false
  }

  // 完成测试
  function finishQuiz() {
    endTime.value = new Date().toISOString()
  }

  // 生成报告
  function generateReport() {
    const correctCount = userAnswers.value.filter(a => a.isCorrect).length
    const accuracy = totalQuestions.value > 0 
      ? ((correctCount / totalQuestions.value) * 100).toFixed(2) 
      : 0

    const categoryStats = {}
    const difficultyStats = {}

    userAnswers.value.forEach(answer => {
      // 分类统计
      if (!categoryStats[answer.category]) {
        categoryStats[answer.category] = { total: 0, correct: 0 }
      }
      categoryStats[answer.category].total++
      if (answer.isCorrect) {
        categoryStats[answer.category].correct++
      }

      // 难度统计
      if (!difficultyStats[answer.difficulty]) {
        difficultyStats[answer.difficulty] = { total: 0, correct: 0 }
      }
      difficultyStats[answer.difficulty].total++
      if (answer.isCorrect) {
        difficultyStats[answer.difficulty].correct++
      }
    })

    const report = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      startTime: startTime.value,
      endTime: endTime.value,
      totalQuestions: totalQuestions.value,
      correctCount,
      accuracy: parseFloat(accuracy),
      answers: userAnswers.value,
      categoryStats,
      difficultyStats
    }

    return report
  }

  // 重置
  function reset() {
    questions.value = []
    currentIndex.value = 0
    userAnswers.value = []
    startTime.value = null
    endTime.value = null
  }

  return {
    questions,
    currentIndex,
    currentQuestion,
    totalQuestions,
    progress,
    userAnswers,
    loadQuestions,
    submitAnswer,
    nextQuestion,
    finishQuiz,
    generateReport,
    reset
  }
})
