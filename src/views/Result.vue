<template>
  <div class="result-container">
    <div class="result-wrapper">
      <!-- 顶部标题 -->
      <div class="header">
        <h1 class="title">测试报告</h1>
        <p class="subtitle">{{ formatDate(report.timestamp) }}</p>
      </div>

      <!-- 总体成绩卡片 -->
      <div class="score-card">
        <div class="score-circle">
          <el-progress
            type="circle"
            :percentage="report.accuracy"
            :width="200"
            :stroke-width="12"
            :color="getScoreColor(report.accuracy)"
          >
            <template #default="{ percentage }">
              <div class="score-content">
                <span class="score-value">{{ percentage }}%</span>
                <span class="score-label">准确率</span>
              </div>
            </template>
          </el-progress>
        </div>
        
        <div class="score-details">
          <div class="detail-item">
            <el-icon class="detail-icon"><Check /></el-icon>
            <div>
              <div class="detail-label">正确题数</div>
              <div class="detail-value">{{ report.correctCount }} / {{ report.totalQuestions }}</div>
            </div>
          </div>
          
          <div class="detail-item">
            <el-icon class="detail-icon"><Clock /></el-icon>
            <div>
              <div class="detail-label">用时</div>
              <div class="detail-value">{{ getDuration() }}</div>
            </div>
          </div>
          
          <div class="detail-item">
            <el-icon class="detail-icon"><Trophy /></el-icon>
            <div>
              <div class="detail-label">评级</div>
              <div class="detail-value">{{ getRating(report.accuracy) }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 分类统计 -->
      <div class="stats-section">
        <h2 class="section-title">
          <el-icon><DataAnalysis /></el-icon>
          分类统计
        </h2>
        <div class="stats-grid">
          <div 
            v-for="(stats, category) in report.categoryStats" 
            :key="category"
            class="stat-card"
          >
            <div class="stat-header">
              <el-icon class="stat-icon" :style="{ color: getCategoryColor(category) }">
                <component :is="getCategoryIcon(category)" />
              </el-icon>
              <h3>{{ getCategoryName(category) }}</h3>
            </div>
            <div class="stat-progress">
              <el-progress
                :percentage="(stats.correct / stats.total) * 100"
                :color="getCategoryColor(category)"
              />
            </div>
            <div class="stat-numbers">
              <span>{{ stats.correct }} / {{ stats.total }}</span>
              <span class="stat-percentage">
                {{ ((stats.correct / stats.total) * 100).toFixed(0) }}%
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- 难度统计 -->
      <div class="stats-section">
        <h2 class="section-title">
          <el-icon><TrendCharts /></el-icon>
          难度统计
        </h2>
        <div class="difficulty-stats">
          <div 
            v-for="(stats, difficulty) in report.difficultyStats" 
            :key="difficulty"
            class="difficulty-item"
          >
            <div class="difficulty-header">
              <el-tag :type="getDifficultyType(difficulty)" size="large">
                {{ getDifficultyName(difficulty) }}
              </el-tag>
              <span class="difficulty-accuracy">
                {{ ((stats.correct / stats.total) * 100).toFixed(1) }}%
              </span>
            </div>
            <el-progress
              :percentage="(stats.correct / stats.total) * 100"
              :color="getDifficultyColor(difficulty)"
              :stroke-width="20"
            >
              <template #default="{ percentage }">
                {{ stats.correct }} / {{ stats.total }}
              </template>
            </el-progress>
          </div>
        </div>
      </div>

      <!-- 答题详情 -->
      <div class="answers-section">
        <h2 class="section-title">
          <el-icon><List /></el-icon>
          答题详情
        </h2>
        <div class="answers-list">
          <div 
            v-for="(answer, index) in report.answers" 
            :key="answer.questionId"
            class="answer-item"
            :class="{ correct: answer.isCorrect, incorrect: !answer.isCorrect }"
          >
            <div class="answer-header">
              <div class="answer-number">题目 {{ index + 1 }}</div>
              <div class="answer-tags">
                <el-tag size="small" :type="getCategoryType(answer.category)">
                  {{ getCategoryName(answer.category) }}
                </el-tag>
                <el-tag size="small" :type="getDifficultyType(answer.difficulty)">
                  {{ getDifficultyName(answer.difficulty) }}
                </el-tag>
              </div>
              <div class="answer-result">
                <el-icon v-if="answer.isCorrect" class="correct-icon"><CircleCheck /></el-icon>
                <el-icon v-else class="incorrect-icon"><CircleClose /></el-icon>
              </div>
            </div>
            <div class="answer-details">
              <div class="answer-row">
                <span class="label">你的答案：</span>
                <span :class="answer.isCorrect ? 'correct-text' : 'incorrect-text'">
                  {{ getAnswerLabel(answer.userAnswer) }}
                </span>
              </div>
              <div v-if="!answer.isCorrect" class="answer-row">
                <span class="label">正确答案：</span>
                <span class="correct-text">{{ getAnswerLabel(answer.correctAnswer) }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 操作按钮 -->
      <div class="actions">
        <el-button size="large" @click="goHome">
          <el-icon class="mr-2"><HomeFilled /></el-icon>
          返回首页
        </el-button>
        <el-button type="primary" size="large" @click="downloadReport">
          <el-icon class="mr-2"><Download /></el-icon>
          下载报告
        </el-button>
        <el-button type="success" size="large" @click="restartQuiz">
          <el-icon class="mr-2"><Refresh /></el-icon>
          再测一次
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useQuizStore } from '../stores/quiz'
import { loadReport } from '../utils/storage'
import { ElMessage } from 'element-plus'

const route = useRoute()
const router = useRouter()
const quizStore = useQuizStore()

const report = ref({
  id: '',
  timestamp: new Date().toISOString(),
  totalQuestions: 0,
  correctCount: 0,
  accuracy: 0,
  answers: [],
  categoryStats: {},
  difficultyStats: {}
})

onMounted(async () => {
  // 尝试从store获取报告
  const storeReport = quizStore.generateReport()
  if (storeReport.id === route.params.id) {
    report.value = storeReport
  } else {
    // 尝试从文件加载报告
    try {
      const savedReport = await loadReport(route.params.id)
      if (savedReport) {
        report.value = savedReport
      } else {
        ElMessage.error('未找到报告')
        router.push('/')
      }
    } catch (error) {
      console.error('加载报告失败:', error)
      ElMessage.error('加载报告失败')
      router.push('/')
    }
  }
})

function formatDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  })
}

function getDuration() {
  if (!report.value.startTime || !report.value.endTime) return '-'
  
  const start = new Date(report.value.startTime)
  const end = new Date(report.value.endTime)
  const seconds = Math.floor((end - start) / 1000)
  
  const minutes = Math.floor(seconds / 60)
  const secs = seconds % 60
  
  if (minutes > 0) {
    return `${minutes}分${secs}秒`
  }
  return `${secs}秒`
}

function getScoreColor(score) {
  if (score >= 90) return '#67C23A'
  if (score >= 70) return '#409EFF'
  if (score >= 60) return '#E6A23C'
  return '#F56C6C'
}

function getRating(score) {
  if (score >= 95) return '大师级'
  if (score >= 85) return '优秀'
  if (score >= 75) return '良好'
  if (score >= 60) return '及格'
  return '需要提高'
}

function getCategoryColor(category) {
  const colors = {
    text: '#409EFF',
    image: '#67C23A',
    video: '#E6A23C',
    music: '#F56C6C'
  }
  return colors[category] || '#909399'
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
  return names[category] || category
}

function getCategoryType(category) {
  const types = {
    text: 'primary',
    image: 'success',
    video: 'warning',
    music: 'danger'
  }
  return types[category] || 'info'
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
  return names[difficulty] || difficulty
}

function getDifficultyColor(difficulty) {
  const colors = {
    easy: '#67C23A',
    medium: '#E6A23C',
    hard: '#F56C6C'
  }
  return colors[difficulty] || '#909399'
}

function getAnswerLabel(value) {
  return value === 'ai' ? 'AI 生成' : '人工创作'
}

function goHome() {
  quizStore.reset()
  router.push('/')
}

async function restartQuiz() {
  quizStore.reset()
  try {
    await quizStore.loadQuestions()
    router.push('/quiz')
  } catch (error) {
    ElMessage.error('加载题目失败')
  }
}

function downloadReport() {
  const dataStr = JSON.stringify(report.value, null, 2)
  const blob = new Blob([dataStr], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `report_${report.value.id}.json`
  link.click()
  URL.revokeObjectURL(url)
  ElMessage.success('报告下载成功')
}
</script>

<style lang="scss" scoped>
.result-container {
  min-height: 100vh;
  padding: 2rem;
}

.result-wrapper {
  max-width: 1000px;
  margin: 0 auto;
}

.header {
  text-align: center;
  margin-bottom: 2rem;
  color: white;
}

.title {
  font-size: 2.5rem;
  margin: 0 0 0.5rem 0;
  font-weight: 700;
}

.subtitle {
  margin: 0;
  opacity: 0.9;
  font-size: 1.1rem;
}

.score-card {
  background: white;
  border-radius: 20px;
  padding: 3rem;
  margin-bottom: 2rem;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
  display: flex;
  gap: 3rem;
  align-items: center;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
}

.score-circle {
  flex-shrink: 0;
}

.score-content {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.score-value {
  font-size: 2.5rem;
  font-weight: 700;
  color: #333;
}

.score-label {
  font-size: 0.9rem;
  color: #666;
  margin-top: 0.5rem;
}

.score-details {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.detail-item {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.detail-icon {
  font-size: 2rem;
  color: #409EFF;
}

.detail-label {
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 0.25rem;
}

.detail-value {
  font-size: 1.3rem;
  font-weight: 600;
  color: #333;
}

.stats-section {
  background: white;
  border-radius: 20px;
  padding: 2rem;
  margin-bottom: 2rem;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
}

.section-title {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.5rem;
  margin: 0 0 1.5rem 0;
  color: #333;
  
  .el-icon {
    font-size: 1.8rem;
    color: #409EFF;
  }
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
}

.stat-card {
  padding: 1.5rem;
  background: #f5f7fa;
  border-radius: 12px;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }
}

.stat-header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
  
  h3 {
    margin: 0;
    font-size: 1.1rem;
    color: #333;
  }
}

.stat-icon {
  font-size: 1.5rem;
}

.stat-progress {
  margin-bottom: 0.5rem;
}

.stat-numbers {
  display: flex;
  justify-content: space-between;
  font-size: 0.95rem;
  color: #666;
}

.stat-percentage {
  font-weight: 600;
  color: #333;
}

.difficulty-stats {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.difficulty-item {
  padding: 1rem;
  background: #f5f7fa;
  border-radius: 12px;
}

.difficulty-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.75rem;
}

.difficulty-accuracy {
  font-weight: 600;
  font-size: 1.1rem;
  color: #333;
}

.answers-section {
  background: white;
  border-radius: 20px;
  padding: 2rem;
  margin-bottom: 2rem;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
}

.answers-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.answer-item {
  padding: 1rem;
  border-radius: 12px;
  border: 2px solid transparent;
  transition: all 0.3s ease;
  
  &.correct {
    background: #f0f9ff;
    border-color: #67C23A;
  }
  
  &.incorrect {
    background: #fef0f0;
    border-color: #F56C6C;
  }
}

.answer-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 0.75rem;
}

.answer-number {
  font-weight: 600;
  color: #333;
}

.answer-tags {
  display: flex;
  gap: 0.5rem;
  flex: 1;
}

.answer-result {
  .el-icon {
    font-size: 1.5rem;
  }
  
  .correct-icon {
    color: #67C23A;
  }
  
  .incorrect-icon {
    color: #F56C6C;
  }
}

.answer-details {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.answer-row {
  font-size: 0.95rem;
  
  .label {
    color: #666;
    margin-right: 0.5rem;
  }
}

.correct-text {
  color: #67C23A;
  font-weight: 600;
}

.incorrect-text {
  color: #F56C6C;
  font-weight: 600;
}

.actions {
  display: flex;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.mr-2 {
  margin-right: 0.5rem;
}
</style>
