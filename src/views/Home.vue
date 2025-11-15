<template>
  <div class="home-container">
    <div class="content-wrapper">
      <div class="hero-section">
        <div class="title-group">
          <h1 class="main-title">
            <span class="gradient-text">AI vs 人工</span>
          </h1>
          <p class="subtitle">内容识别挑战</p>
        </div>
        
        <div class="description">
          <el-icon class="desc-icon"><InfoFilled /></el-icon>
          <p>测试你分辨AI生成内容和人工创作内容的能力</p>
        </div>

        <div class="features">
          <div class="feature-card" v-for="feature in features" :key="feature.title">
            <el-icon class="feature-icon" :style="{ color: feature.color }">
              <component :is="feature.icon" />
            </el-icon>
            <h3>{{ feature.title }}</h3>
            <p>{{ feature.desc }}</p>
          </div>
        </div>

        <el-button 
          type="primary" 
          size="large" 
          class="start-button"
          @click="startQuiz"
          :loading="loading"
        >
          <el-icon class="mr-2"><CaretRight /></el-icon>
          开始挑战
        </el-button>

        <div class="stats">
          <div class="stat-item">
            <el-icon><Document /></el-icon>
            <span>多种内容类型</span>
          </div>
          <div class="stat-item">
            <el-icon><TrendCharts /></el-icon>
            <span>详细数据分析</span>
          </div>
          <div class="stat-item">
            <el-icon><Medal /></el-icon>
            <span>能力评估报告</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useQuizStore } from '../stores/quiz'
import { ElMessage } from 'element-plus'

const router = useRouter()
const quizStore = useQuizStore()
const loading = ref(false)

const features = [
  {
    icon: 'Edit',
    title: '文字识别',
    desc: '分辨AI创作的文章和人工写作',
    color: '#409EFF'
  },
  {
    icon: 'Picture',
    title: '图片识别',
    desc: '判断图片是AI生成还是真实拍摄',
    color: '#67C23A'
  },
  {
    icon: 'VideoCamera',
    title: '视频识别',
    desc: '识别AI制作的视频内容',
    color: '#E6A23C'
  },
  {
    icon: 'Headset',
    title: '音乐识别',
    desc: '区分AI作曲和人工创作',
    color: '#F56C6C'
  }
]

async function startQuiz() {
  loading.value = true
  try {
    await quizStore.loadQuestions()
    if (quizStore.totalQuestions === 0) {
      ElMessage.warning('暂无题目，请先添加题目文件')
      return
    }
    router.push('/quiz')
  } catch (error) {
    ElMessage.error('加载题目失败，请检查题目文件')
  } finally {
    loading.value = false
  }
}
</script>

<style lang="scss" scoped>
.home-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
}

.content-wrapper {
  max-width: 1200px;
  width: 100%;
}

.hero-section {
  text-align: center;
  animation: fadeInUp 0.8s ease-out;
}

.title-group {
  margin-bottom: 2rem;
}

.main-title {
  font-size: 4rem;
  font-weight: 800;
  margin: 0 0 1rem 0;
  animation: slideDown 0.6s ease-out;
  
  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
}

.gradient-text {
  background: linear-gradient(135deg, #fff 0%, #f0f0f0 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-shadow: 0 4px 20px rgba(255, 255, 255, 0.3);
}

.subtitle {
  font-size: 1.5rem;
  color: rgba(255, 255, 255, 0.9);
  margin: 0;
  font-weight: 300;
  letter-spacing: 0.1em;
  
  @media (max-width: 768px) {
    font-size: 1.2rem;
  }
}

.description {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  margin: 2rem 0 3rem 0;
  color: rgba(255, 255, 255, 0.85);
  font-size: 1.1rem;
}

.desc-icon {
  font-size: 1.3rem;
}

.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin: 3rem 0;
}

.feature-card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  padding: 2rem;
  transition: all 0.3s ease;
  border: 1px solid rgba(255, 255, 255, 0.2);
  
  &:hover {
    transform: translateY(-8px);
    background: rgba(255, 255, 255, 0.15);
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.2);
  }
  
  h3 {
    color: white;
    margin: 1rem 0 0.5rem 0;
    font-size: 1.2rem;
  }
  
  p {
    color: rgba(255, 255, 255, 0.8);
    margin: 0;
    font-size: 0.95rem;
  }
}

.feature-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.start-button {
  margin: 3rem 0 2rem 0;
  padding: 1.5rem 4rem;
  font-size: 1.2rem;
  font-weight: 600;
  border-radius: 50px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: 2px solid rgba(255, 255, 255, 0.3);
  transition: all 0.3s ease;
  
  &:hover {
    transform: scale(1.05);
    box-shadow: 0 8px 30px rgba(102, 126, 234, 0.4);
  }
  
  &:active {
    transform: scale(0.98);
  }
}

.stats {
  display: flex;
  justify-content: center;
  gap: 3rem;
  margin-top: 3rem;
  flex-wrap: wrap;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: rgba(255, 255, 255, 0.9);
  font-size: 1rem;
  
  .el-icon {
    font-size: 1.5rem;
  }
}

.mr-2 {
  margin-right: 0.5rem;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
