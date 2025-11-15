// 保存报告到本地存储
export async function saveReport(report) {
  try {
    // 在浏览器环境中，我们使用localStorage作为备份
    localStorage.setItem(`report_${report.id}`, JSON.stringify(report))
    
    // 同时尝试将报告发送到服务器（如果有后端API）
    // 这里使用浏览器的文件下载功能模拟保存
    console.log('报告已保存到 localStorage:', report.id)
    
    return true
  } catch (error) {
    console.error('保存报告失败:', error)
    throw error
  }
}

// 从本地存储加载报告
export async function loadReport(reportId) {
  try {
    const reportData = localStorage.getItem(`report_${reportId}`)
    if (reportData) {
      return JSON.parse(reportData)
    }
    return null
  } catch (error) {
    console.error('加载报告失败:', error)
    throw error
  }
}

// 获取所有报告列表
export function getAllReports() {
  const reports = []
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i)
    if (key && key.startsWith('report_')) {
      try {
        const report = JSON.parse(localStorage.getItem(key))
        reports.push(report)
      } catch (error) {
        console.error('解析报告失败:', key, error)
      }
    }
  }
  return reports.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
}

// 删除报告
export function deleteReport(reportId) {
  try {
    localStorage.removeItem(`report_${reportId}`)
    return true
  } catch (error) {
    console.error('删除报告失败:', error)
    return false
  }
}

// 清空所有报告
export function clearAllReports() {
  const keys = []
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i)
    if (key && key.startsWith('report_')) {
      keys.push(key)
    }
  }
  keys.forEach(key => localStorage.removeItem(key))
  return keys.length
}

// 导出报告为JSON文件
export function exportReportAsFile(report) {
  const dataStr = JSON.stringify(report, null, 2)
  const blob = new Blob([dataStr], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `report_${report.id}.json`
  link.click()
  URL.revokeObjectURL(url)
}
