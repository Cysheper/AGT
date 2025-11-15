<template>
  <div class="quiz-container">
    <div class="quiz-wrapper">
      <!-- 顶部进度条 -->
      <div class="header">
        <el-progress 
          :percentage="quizStore.progress" 
          :stroke-width="8"
          :show-text="false"
          class="progress-bar"
        />
        <div class="header-info">
          <span class="question-counter">
            题目 {{ quizStore.currentIndex + 1 }} / {{ quizStore.totalQuestions }}
          </span>
          <el-button 
            text 
            class="exit-btn"
            @click="confirmExit"
          >
            <el-icon><CloseBold /></el-icon>
            退出
          </el-button>
        </div>
      </div>

      <!-- 题目卡片 -->
      <div class="question-card" v-if="currentQuestion">
        <div class="category-tag">
          <el-tag :type="getCategoryType(currentQuestion.category)" size="large">
            <el-icon class="mr-1"><component :is="getCategoryIcon(currentQuestion.category)" /></el-icon>
            {{ getCategoryName(currentQuestion.category) }}
          </el-tag>
          <el-tag :type="getDifficultyType(currentQuestion.difficulty)" size="large">
            {{ getDifficultyName(currentQuestion.difficulty) }}
          </el-tag>
        </div>

        <h2 class="question-title">{{ currentQuestion.question }}</h2>

        <!-- 内容展示区 -->
        <div class="content-display">
          <!-- 文字内容 -->
          <div v-if="currentQuestion.category === 'text'" class="text-content">
            <div class="content-box">
              <p>{{ currentQuestion.content }}</p>
            </div>
          </div>

          <!-- 图片内容 -->
          <div v-else-if="currentQuestion.category === 'image'" class="image-content">
            <el-image 
              :src="currentQuestion.mediaUrl" 
              fit="contain"
              class="media-image"
              :preview-src-list="[currentQuestion.mediaUrl]"
            >
              <template #error>
                <div class="image-error">
                  <el-icon><PictureFilled /></el-icon>
                  <span>图片加载失败</span>
                </div>
              </template>
            </el-image>
            <p v-if="currentQuestion.content" class="media-desc">{{ currentQuestion.content }}</p>
          </div>

          <!-- 视频内容 -->
          <div v-else-if="currentQuestion.category === 'video'" class="video-content">
            <video 
              :src="currentQuestion.mediaUrl" 
              controls 
              class="media-video"
            >
              您的浏览器不支持视频播放
            </video>
            <p v-if="currentQuestion.content" class="media-desc">{{ currentQuestion.content }}</p>
          </div>

          <!-- 音乐内容 -->
          <div v-else-if="currentQuestion.category === 'music'" class="music-content">
            <div class="audio-player">
              <el-icon class="music-icon"><Headset /></el-icon>
              <audio 
                :src="currentQuestion.mediaUrl" 
                controls 
                class="media-audio"
              >
                您的浏览器不支持音频播放
              </audio>
            </div>
            <p v-if="currentQuestion.content" class="media-desc">{{ currentQuestion.content }}</p>
          </div>
        </div>

        <!-- 答案选项 -->
        <div class="answer-options">
          <el-button
            v-for="option in answerOptions"
            :key="option.value"
            :type="selectedAnswer === option.value ? 'primary' : ''"
            size="large"
            class="answer-btn"
            @click="selectAnswer(option.value)"
            :disabled="answered"
          >
            <el-icon class="mr-2"><component :is="option.icon" /></el-icon>
            {{ option.label }}
          </el-button>
        </div>

        <!-- 提交/下一题按钮 -->
        <div class="action-buttons">
          <el-button
            v-if="!answered"
            type="primary"
            size="large"
            class="submit-btn"
            @click="submitAnswer"
            :disabled="!selectedAnswer"
          >
            提交答案
          </el-button>
          <el-button
            v-else
            type="success"
            size="large"
            class="next-btn"
            @click="nextQuestion"
          >
            {{ isLastQuestion ? '查看结果' : '下一题' }}
            <el-icon class="ml-2"><ArrowRight /></el-icon>
          </el-button>
        </div>

        <!-- 答案解析 -->
        <transition name="slide-up">
          <div v-if="answered" class="explanation">
            <el-alert
              :title="isCorrect ? '回答正确！' : '回答错误！'"
              :type="isCorrect ? 'success' : 'error'"
              :closable="false"
            >
              <template #default>
                <p class="correct-answer">
                  正确答案：<strong>{{ getAnswerLabel(currentQuestion.answer) }}</strong>
                </p>
                <p class="explanation-text">{{ currentQuestion.explanation }}</p>
              </template>
            </el-alert>
          </div>
        </transition>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useQuizStore } from '../stores/quiz'
import { ElMessageBox, ElMessage } from 'element-plus'
import { saveReport } from '../utils/storage'

const router = useRouter()
const quizStore = useQuizStore()

const selectedAnswer = ref(null)
const answered = ref(false)
const isCorrect = ref(false)

const currentQuestion = computed(() => quizStore.currentQuestion)
const isLastQuestion = computed(() => 
  quizStore.currentIndex === quizStore.totalQuestions - 1
)

const answerOptions = [
  { value: 'ai', label: 'AI 生成', icon: 'Cpu' },
  { value: 'human', label: '人工创作', icon: 'User' }
]

function getCategoryType(category) {
  const types = {
    text: 'primary',
    image: 'success',
    video: 'warning',
    music: 'danger'
  }
  return types[category] || 'info'
}

function getCategoryIcon(category) {
  const icons = {
    text: 'Edit',
    image: 'Picture',
    video: 'VideoCamera',
    music: 'Headset'
  }
  return icons[category] || 'Document'
}

function getCategoryName(category) {
  const names = {
    text: '文字',
    image: '图片',
    video: '视频',
    music: '音乐'
  }
  return names[category] || '未知'
}

function getDifficultyType(difficulty) {
  const types = {
    easy: 'success',
    medium: 'warning',
    hard: 'danger'
  }
  return types[difficulty] || 'info'
}

function getDifficultyName(difficulty) {
  const names = {
    easy: '简单',
    medium: '中等',
    hard: '困难'
  }
  return names[difficulty] || '未知'
}

function getAnswerLabel(value) {
  const option = answerOptions.find(o => o.value === value)
  return option ? option.label : value
}

function selectAnswer(value) {
  if (!answered.value) {
    selectedAnswer.value = value
  }
}

function submitAnswer() {
  if (!selectedAnswer.value) return
  
  answered.value = true
  isCorrect.value = selectedAnswer.value === currentQuestion.value.answer
  
  quizStore.submitAnswer(selectedAnswer.value)
  
  if (isCorrect.value) {
    ElMessage.success('回答正确！')
  } else {
    ElMessage.error('回答错误！')
  }
}

async function nextQuestion() {
  const hasNext = quizStore.nextQuestion()
  
  if (hasNext) {
    // 重置状态
    selectedAnswer.value = null
    answered.value = false
    isCorrect.value = false
  } else {
    // 完成测试
    quizStore.finishQuiz()
    const report = quizStore.generateReport()
    
    try {
      await saveReport(report)
      router.push(`/result/${report.id}`)
    } catch (error) {
      console.error('保存报告失败:', error)
      ElMessage.warning('报告保存失败，但仍可查看结果')
      router.push(`/result/${report.id}`)
    }
  }
}

async function confirmExit() {
  try {
    await ElMessageBox.confirm(
      '确定要退出测试吗？当前进度将不会保存。',
      '确认退出',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )
    quizStore.reset()
    router.push('/')
  } catch {
    // 用户取消
  }
}
</script>

<style lang="scss" scoped>
.quiz-container {
  min-height: 100vh;
  padding: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.quiz-wrapper {
  max-width: 900px;
  width: 100%;
}

.header {
  margin-bottom: 2rem;
}

.progress-bar {
  margin-bottom: 1rem;
  
  :deep(.el-progress-bar__outer) {
    background-color: rgba(255, 255, 255, 0.2);
  }
}

.header-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: white;
  font-size: 1.1rem;
}

.exit-btn {
  color: rgba(255, 255, 255, 0.9);
  
  &:hover {
    color: white;
  }
}

.question-card {
  background: white;
  border-radius: 20px;
  padding: 2.5rem;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
  animation: slideIn 0.5s ease-out;
}

.category-tag {
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.question-title {
  font-size: 1.5rem;
  color: #333;
  margin: 0 0 2rem 0;
  font-weight: 600;
}

.content-display {
  margin-bottom: 2rem;
}

.text-content {
  .content-box {
    background: #f5f7fa;
    padding: 1.5rem;
    border-radius: 12px;
    border-left: 4px solid #409EFF;
    
    p {
      margin: 0;
      line-height: 1.8;
      color: #333;
      font-size: 1rem;
    }
  }
}

.image-content,
.video-content,
.music-content {
  text-align: center;
}

.media-image {
  max-width: 100%;
  max-height: 400px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.image-error {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  padding: 3rem;
  color: #999;
  
  .el-icon {
    font-size: 3rem;
  }
}

.media-video {
  max-width: 100%;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.audio-player {
  background: #f5f7fa;
  padding: 2rem;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.music-icon {
  font-size: 3rem;
  color: #409EFF;
}

.media-audio {
  width: 100%;
  max-width: 500px;
}

.media-desc {
  margin-top: 1rem;
  color: #666;
  font-size: 0.95rem;
}

.answer-options {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
}

.answer-btn {
  flex: 1;
  padding: 1.5rem;
  font-size: 1.1rem;
  border-radius: 12px;
  transition: all 0.3s ease;
  
  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }
}

.action-buttons {
  display: flex;
  justify-content: center;
}

.submit-btn,
.next-btn {
  padding: 1rem 3rem;
  font-size: 1.1rem;
  border-radius: 50px;
}

.explanation {
  margin-top: 2rem;
  
  .correct-answer {
    margin: 0 0 0.5rem 0;
    font-size: 1rem;
    
    strong {
      color: #409EFF;
    }
  }
  
  .explanation-text {
    margin: 0;
    line-height: 1.6;
    color: #666;
  }
}

.mr-1 {
  margin-right: 0.25rem;
}

.mr-2 {
  margin-right: 0.5rem;
}

.ml-2 {
  margin-left: 0.5rem;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateX(20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.slide-up-enter-active,
.slide-up-leave-active {
  transition: all 0.3s ease;
}

.slide-up-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.slide-up-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
