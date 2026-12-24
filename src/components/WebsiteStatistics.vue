<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { statisticsService, type Statistics } from "../services/statisticsService";

const statistics = ref<Statistics | null>(null);
const loading = ref(true);
const error = ref<string | null>(null);
const updatedTime = ref("");

const fallback: Statistics = {
  totalVisitors: 12880,
  todayVisitors: 86,
  responseTime: 120,
  uptime: {
    days: 128,
    hours: 0,
    minutes: 0,
    formatted: "128 days",
  },
  lastUpdated: new Date().toISOString(),
};

const fetchStatistics = async () => {
  loading.value = true;
  error.value = null;
  try {
    const timeout = new Promise((_, reject) => window.setTimeout(() => reject(new Error("请求超时")), 3200));
    const result = (await Promise.race([statisticsService.getStatistics(), timeout])) as {
      success: boolean;
      data?: Statistics;
      error?: string;
    };
    if (result.success && result.data) {
      statistics.value = result.data;
    } else {
      statistics.value = fallback;
      error.value = "实时统计暂时不可用，当前显示缓存基线。";
    }
  } catch {
    statistics.value = fallback;
    error.value = "实时统计暂时不可用，当前显示缓存基线。";
  } finally {
    updatedTime.value = new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" });
    loading.value = false;
  }
};

const formatNumber = (value: number) =>
  value >= 1000000 ? `${(value / 1000000).toFixed(1)}M`
  : value >= 1000 ? `${(value / 1000).toFixed(1)}K`
  : value.toString();

const rows = computed(() => {
  if (!statistics.value) return [];
  return [
    { label: "累计访问", value: formatNumber(statistics.value.totalVisitors), unit: "次" },
    { label: "今日访问", value: formatNumber(statistics.value.todayVisitors), unit: "次" },
    { label: "响应耗时", value: String(statistics.value.responseTime), unit: "ms" },
    { label: "持续运行", value: String(statistics.value.uptime.days), unit: "天" },
  ];
});

onMounted(fetchStatistics);
</script>

<template>
  <div class="stats-block">
    <div v-if="loading" class="state-box surface">
      <div class="spinner" />
      <p>正在同步运行指标…</p>
    </div>

    <template v-else>
      <dl class="metric-strip">
        <div v-for="row in rows" :key="row.label" class="metric-cell">
          <dt class="metric-label">{{ row.label }}</dt>
          <dd class="metric-value">
            {{ row.value }}<span class="metric-unit">{{ row.unit }}</span>
          </dd>
        </div>
      </dl>

      <div class="stats-foot">
        <p v-if="error" class="stats-warning">{{ error }}</p>
        <p v-else class="stats-stamp mono">同步时间 {{ updatedTime }}</p>
        <button class="btn btn-ghost btn-sm" type="button" :disabled="loading" @click="fetchStatistics">
          刷新指标
        </button>
      </div>
    </template>
  </div>
</template>

<style scoped>
.stats-block {
  display: grid;
  gap: 12px;
}

.stats-block .metric-strip {
  margin-bottom: 0;
}

.metric-unit {
  margin-left: 4px;
  color: var(--ink-muted);
  font-family: var(--font-sans);
  font-size: 0.85rem;
  font-weight: 500;
}

.stats-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.stats-stamp {
  color: var(--ink-muted);
  font-size: 0.78rem;
}

.stats-warning {
  color: var(--warning);
  font-size: 0.84rem;
}
</style>
