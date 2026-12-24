<script setup lang="ts">
import { RefreshCw } from "@lucide/vue";
import { computed, onMounted, ref } from "vue";
import { toast } from "vue-sonner";
import siteReportService, { type DailySiteReport, type DailySiteReportSummary } from "../services/siteReportService";
import { visitAnalyticsService, type AccessAnalytics } from "../services/visitAnalyticsService";

const analytics = ref<AccessAnalytics | null>(null);
const loading = ref(true);
const error = ref<string | null>(null);
const mapMode = ref<"scatter" | "heatmap">("scatter");
const reportPassword = ref("");
const reportAuthenticated = ref(false);
const reportLoading = ref(false);
const reportError = ref<string | null>(null);
const reportSummaries = ref<DailySiteReportSummary[]>([]);
const selectedReport = ref<DailySiteReport | null>(null);

const topCountries = computed(() => analytics.value?.countries.slice(0, 8) ?? []);
const recentLogs = computed(() => analytics.value?.recent ?? []);
const topPaths = computed(() => analytics.value?.topPaths ?? []);
const hourly = computed(() => analytics.value?.hourly ?? []);
const today = computed(() => new Date().toISOString().split("T")[0]);
const maxCountry = computed(() => Math.max(1, ...topCountries.value.map((item) => item.value)));
const maxHourly = computed(() => Math.max(1, ...hourly.value.map((item) => item.value)));

const mapPoints = computed(() => {
  const points = analytics.value?.chinaCities ?? [];
  const maxValue = Math.max(1, ...points.map((item) => item.value[2]));

  return points.map((item) => {
    const [lng, lat, value] = item.value;
    const x = ((lng - 73) / (135 - 73)) * 100;
    const y = (1 - (lat - 18) / (54 - 18)) * 100;
    return {
      name: item.name,
      value,
      x: Math.min(95, Math.max(5, x)),
      y: Math.min(90, Math.max(10, y)),
      size: mapMode.value === "heatmap"
        ? Math.max(24, Math.min(78, 20 + (value / maxValue) * 58))
        : Math.max(8, Math.min(20, 6 + (value / maxValue) * 14)),
      opacity: mapMode.value === "heatmap"
        ? Math.max(0.24, Math.min(0.65, value / maxValue))
        : 0.9,
    };
  });
});

const formatTime = (value: string) =>
  new Date(value).toLocaleString("zh-CN", {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

const formatLocation = (log: { country?: string; region?: string; city?: string }) =>
  [log.country, log.region, log.city].filter(Boolean).join(" / ") || "-";

const loadAnalytics = async () => {
  loading.value = true;
  error.value = null;
  const result = await visitAnalyticsService.getAnalytics();
  if (result.success && result.data) {
    analytics.value = result.data;
  } else {
    error.value = result.error || "加载失败";
  }
  loading.value = false;
};

const authenticateReports = async () => {
  if (!reportPassword.value.trim()) return;
  reportLoading.value = true;
  reportError.value = null;
  const result = await siteReportService.verifyAdminPassword(reportPassword.value.trim());
  if (result.success && result.data) {
    reportAuthenticated.value = true;
    reportSummaries.value = result.data.reports;
    await loadReport(reportSummaries.value[0]?.date || today.value);
  } else {
    reportError.value = result.error || "验证失败";
  }
  reportLoading.value = false;
};

const loadReportSummaries = async () => {
  const result = await siteReportService.getReportSummaries(14);
  if (result.success && result.data) reportSummaries.value = result.data.reports;
  else reportError.value = result.error || "加载失败";
};

const loadReport = async (date: string) => {
  if (!date) return;
  reportLoading.value = true;
  reportError.value = null;
  const result = await siteReportService.getDailyReport(date);
  if (result.success && result.data) selectedReport.value = result.data;
  else reportError.value = result.error || "加载失败";
  reportLoading.value = false;
};

const regenerateReport = async () => {
  if (!selectedReport.value) return;
  reportLoading.value = true;
  const result = await siteReportService.regenerateDailyReport(selectedReport.value.date);
  if (result.success && result.data) {
    selectedReport.value = result.data;
    toast.success("日报已重新生成");
    await loadReportSummaries();
  } else {
    toast.error(result.error || "刷新失败");
  }
  reportLoading.value = false;
};

onMounted(() => {
  const token = siteReportService.getAdminToken();
  if (token) {
    reportPassword.value = token;
    reportAuthenticated.value = true;
    loadReportSummaries().then(() => loadReport(reportSummaries.value[0]?.date || today.value));
  }
  loadAnalytics();
});
</script>

<template>
  <div class="page-shell">
    <div class="container">
      <header class="page-head">
        <div class="page-title-group">
          <h1 class="page-title">访问</h1>
          <span v-if="analytics" class="page-meta tabular">{{ analytics.total }}</span>
        </div>
        <div class="page-actions">
          <button class="btn btn-secondary btn-sm" type="button" :disabled="loading" @click="loadAnalytics">
            <RefreshCw :size="14" :stroke-width="1.8" :class="{ spin: loading }" />
            <span>刷新</span>
          </button>
        </div>
      </header>

      <div v-if="loading" class="state-box surface">
        <div class="spinner" />
      </div>

      <div v-else-if="error" class="alert" role="alert">
        <span>{{ error }}</span>
      </div>

      <div v-else-if="analytics" class="analytics-stack">
        <dl class="metric-strip">
          <div class="metric-cell">
            <dt class="metric-label">样本</dt>
            <dd class="metric-value">{{ analytics.total }}</dd>
          </div>
          <div class="metric-cell">
            <dt class="metric-label">地区</dt>
            <dd class="metric-value">{{ analytics.countries.length }}</dd>
          </div>
          <div class="metric-cell">
            <dt class="metric-label">中国城市</dt>
            <dd class="metric-value">{{ analytics.chinaCities.length }}</dd>
          </div>
          <div class="metric-cell">
            <dt class="metric-label">路径</dt>
            <dd class="metric-value">{{ topPaths.length }}</dd>
          </div>
        </dl>

        <div class="two-col">
          <section class="panel-box surface">
            <div class="panel-head">
              <h2>地区分布</h2>
            </div>
            <ul v-if="topCountries.length" class="bar-list">
              <li v-for="item in topCountries" :key="item.name">
                <div class="bar-label">
                  <span class="mono">{{ item.name }}</span>
                  <strong class="mono tabular">{{ item.value }}</strong>
                </div>
                <div class="bar-track">
                  <span class="bar-value" :style="{ width: `${(item.value / maxCountry) * 100}%` }" />
                </div>
              </li>
            </ul>
            <p v-else class="empty-note">暂无</p>
          </section>

          <section class="panel-box surface">
            <div class="panel-head">
              <h2>24 小时</h2>
            </div>
            <div class="hour-chart" aria-label="24小时分布">
              <div
                v-for="item in hourly"
                :key="item.hour"
                class="hour-col"
                :title="`${item.hour}:00 · ${item.value}`"
              >
                <span class="hour-bar" :style="{ height: `${Math.max(4, (item.value / maxHourly) * 100)}%` }" />
                <span v-if="Number(item.hour) % 6 === 0" class="hour-tick mono">{{ item.hour }}</span>
              </div>
            </div>
          </section>
        </div>

        <div class="two-col">
          <section class="panel-box surface">
            <div class="panel-head">
              <h2>城市坐标</h2>
              <div class="segmented">
                <button type="button" :class="{ active: mapMode === 'scatter' }" @click="mapMode = 'scatter'">散点</button>
                <button type="button" :class="{ active: mapMode === 'heatmap' }" @click="mapMode = 'heatmap'">热力</button>
              </div>
            </div>
            <div class="geo-plot" :class="mapMode">
              <div class="geo-grid" aria-hidden="true">
                <span class="g-h" style="top: 25%" />
                <span class="g-h" style="top: 50%" />
                <span class="g-h" style="top: 75%" />
                <span class="g-v" style="left: 25%" />
                <span class="g-v" style="left: 50%" />
                <span class="g-v" style="left: 75%" />
                <span
                  v-for="point in mapPoints"
                  :key="`${point.name}-${point.x}-${point.y}`"
                  class="geo-dot"
                  :style="{
                    left: `${point.x}%`,
                    top: `${point.y}%`,
                    width: `${point.size}px`,
                    height: `${point.size}px`,
                    opacity: point.opacity,
                  }"
                  :title="`${point.name} · ${point.value}`"
                />
              </div>
              <p v-if="!mapPoints.length" class="geo-empty">暂无点位</p>
            </div>
            <div v-if="mapPoints.length" class="geo-tags">
              <span v-for="point in mapPoints.slice(0, 8)" :key="point.name" class="badge mono tabular">
                {{ point.name }} {{ point.value }}
              </span>
            </div>
          </section>

          <section class="panel-box surface">
            <div class="panel-head">
              <h2>热门路径</h2>
            </div>
            <ul v-if="topPaths.length" class="rank-rows">
              <li v-for="item in topPaths" :key="item.name">
                <span class="mono">{{ item.name }}</span>
                <strong class="mono tabular">{{ item.value }}</strong>
              </li>
            </ul>
            <p v-else class="empty-note">暂无</p>
          </section>
        </div>

        <section class="panel-box surface">
          <div class="panel-head">
            <h2>最近记录</h2>
            <span class="badge mono tabular">{{ recentLogs.length }}</span>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>时间</th>
                  <th>IP</th>
                  <th>地区</th>
                  <th>路径</th>
                  <th>状态</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="log in recentLogs" :key="log.id">
                  <td class="mono tabular">{{ formatTime(log.time) }}</td>
                  <td class="mono">{{ log.ip || "-" }}</td>
                  <td>{{ formatLocation(log) }}</td>
                  <td class="mono">{{ log.path }}</td>
                  <td>
                    <span :class="['badge', 'mono', log.status < 400 ? 'badge-success' : 'badge-danger']">
                      {{ log.status }}
                    </span>
                  </td>
                </tr>
                <tr v-if="!recentLogs.length">
                  <td colspan="5" class="empty-cell">暂无</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section class="panel-box surface">
          <div class="panel-head">
            <h2>每日日报</h2>
            <button
              v-if="reportAuthenticated && selectedReport"
              class="btn btn-secondary btn-sm"
              type="button"
              :disabled="reportLoading"
              @click="regenerateReport"
            >
              {{ reportLoading ? "刷新中…" : "重生成" }}
            </button>
          </div>

          <form v-if="!reportAuthenticated" class="report-auth" @submit.prevent="authenticateReports">
            <input v-model="reportPassword" type="password" placeholder="管理员密码" />
            <button class="btn" type="submit" :disabled="reportLoading || !reportPassword.trim()">
              {{ reportLoading ? "验证中…" : "解锁" }}
            </button>
          </form>

          <template v-else>
            <div class="report-days">
              <button
                v-for="report in reportSummaries"
                :key="report.date"
                type="button"
                :class="['chip', 'mono', 'tabular', { active: selectedReport?.date === report.date }]"
                @click="loadReport(report.date)"
              >
                {{ report.date }} ({{ report.visits }})
              </button>
            </div>

            <div v-if="selectedReport" class="report-content">
              <dl class="metric-strip report-strip">
                <div class="metric-cell">
                  <dt class="metric-label">访客</dt>
                  <dd class="metric-value">{{ selectedReport.visitors }}</dd>
                </div>
                <div class="metric-cell">
                  <dt class="metric-label">访问</dt>
                  <dd class="metric-value">{{ selectedReport.visits }}</dd>
                </div>
                <div class="metric-cell">
                  <dt class="metric-label">短链</dt>
                  <dd class="metric-value">{{ selectedReport.shortlinks.totalClicks }}</dd>
                </div>
                <div class="metric-cell">
                  <dt class="metric-label">响应</dt>
                  <dd class="metric-value">{{ selectedReport.responseTime }}ms</dd>
                </div>
              </dl>

              <div class="report-three">
                <div>
                  <h3>路径</h3>
                  <ul class="rank-rows">
                    <li v-for="item in selectedReport.topPaths" :key="item.name">
                      <span class="mono">{{ item.name }}</span>
                      <strong class="mono tabular">{{ item.value }}</strong>
                    </li>
                    <li v-if="!selectedReport.topPaths.length" class="empty-note">暂无</li>
                  </ul>
                </div>
                <div>
                  <h3>地区</h3>
                  <ul class="rank-rows">
                    <li v-for="item in selectedReport.countries" :key="item.name">
                      <span class="mono">{{ item.name }}</span>
                      <strong class="mono tabular">{{ item.value }}</strong>
                    </li>
                    <li v-if="!selectedReport.countries.length" class="empty-note">暂无</li>
                  </ul>
                </div>
                <div>
                  <h3>短链</h3>
                  <ul class="rank-rows">
                    <li v-for="item in selectedReport.shortlinks.topLinks" :key="item.code">
                      <span>{{ item.name }}</span>
                      <strong class="mono tabular">{{ item.value }}</strong>
                    </li>
                    <li v-if="!selectedReport.shortlinks.topLinks.length" class="empty-note">暂无</li>
                  </ul>
                </div>
              </div>
            </div>
          </template>

          <p v-if="reportError" class="auth-error" role="alert">{{ reportError }}</p>
        </section>
      </div>
    </div>
  </div>
</template>

<style scoped>
.spin {
  animation: spin 0.8s linear infinite;
}

.analytics-stack {
  display: grid;
  gap: 16px;
}

.analytics-stack > .metric-strip {
  margin-bottom: 4px;
}

.two-col {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.panel-box {
  padding: 20px 22px;
  display: grid;
  gap: 16px;
  align-content: start;
}

.panel-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.panel-head h2 {
  font-size: 1rem;
  font-weight: 700;
}

.bar-list {
  list-style: none;
  display: grid;
  gap: 11px;
}

.bar-label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.82rem;
  margin-bottom: 5px;
}

.bar-track {
  height: 6px;
  border-radius: 999px;
  background-color: var(--bg-subtle);
  overflow: hidden;
}

.bar-value {
  display: block;
  height: 100%;
  background-color: var(--accent);
  border-radius: 999px;
}

.hour-chart {
  height: 164px;
  display: grid;
  grid-template-columns: repeat(24, minmax(0, 1fr));
  align-items: end;
  gap: 4px;
  padding-bottom: 22px;
}

.hour-col {
  position: relative;
  height: 100%;
  display: flex;
  align-items: flex-end;
}

.hour-bar {
  width: 100%;
  background-color: var(--accent);
  border-radius: 3px 3px 0 0;
}

.hour-tick {
  position: absolute;
  bottom: -20px;
  left: 0;
  color: var(--ink-muted);
  font-size: 0.66rem;
}

.segmented {
  display: inline-flex;
  padding: 2px;
  border: 1px solid var(--border);
  border-radius: 999px;
  background-color: var(--bg-subtle);
}

.segmented button {
  padding: 4px 11px;
  border-radius: 999px;
  color: var(--ink-secondary);
  font-size: 0.76rem;
  font-weight: 500;
}

.segmented button.active {
  background-color: var(--bg-elevated);
  color: var(--ink);
  font-weight: 600;
  box-shadow: var(--shadow-sm);
}

.geo-plot {
  position: relative;
  height: 230px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background-color: var(--bg);
  overflow: hidden;
}

.geo-grid {
  position: absolute;
  inset: 0;
}

.g-h,
.g-v {
  position: absolute;
  background-color: var(--border);
}

.g-h {
  left: 0;
  right: 0;
  height: 1px;
}

.g-v {
  top: 0;
  bottom: 0;
  width: 1px;
}

.geo-dot {
  position: absolute;
  border-radius: 50%;
  background-color: var(--accent);
  transform: translate(-50%, -50%);
}

.geo-plot.heatmap .geo-dot {
  background: radial-gradient(circle, var(--accent) 0%, transparent 70%);
}

.geo-empty {
  position: relative;
  height: 100%;
  display: grid;
  place-items: center;
  color: var(--ink-muted);
  font-size: 0.84rem;
}

.geo-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.rank-rows {
  list-style: none;
  border-top: 1px solid var(--border);
}

.rank-rows li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 9px 0;
  border-bottom: 1px solid var(--border);
  font-size: 0.84rem;
  color: var(--ink-secondary);
}

.rank-rows span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.table-wrap {
  overflow-x: auto;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
}

.data-table {
  width: 100%;
  min-width: 660px;
  border-collapse: collapse;
  font-size: 0.82rem;
  text-align: left;
}

.data-table th {
  padding: 10px 14px;
  background-color: var(--bg-subtle);
  border-bottom: 1px solid var(--border);
  color: var(--ink-muted);
  font-weight: 600;
  font-size: 0.76rem;
}

.data-table td {
  padding: 10px 14px;
  border-bottom: 1px solid var(--border);
  color: var(--ink-secondary);
  white-space: nowrap;
}

.data-table tbody tr:last-child td {
  border-bottom: 0;
}

.data-table tbody tr:hover {
  background-color: var(--bg-subtle);
}

.empty-cell,
.empty-note {
  color: var(--ink-muted);
  font-size: 0.84rem;
  text-align: center;
  padding: 18px 0;
}

.report-auth {
  display: grid;
  grid-template-columns: minmax(0, 300px) auto;
  gap: 10px;
  justify-content: start;
}

.report-days {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.report-content {
  display: grid;
  gap: 18px;
}

.report-strip {
  margin-bottom: 0;
}

.report-three {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.report-three h3 {
  font-size: 0.88rem;
  font-weight: 700;
  margin-bottom: 8px;
}

@media (max-width: 860px) {
  .two-col,
  .report-three {
    grid-template-columns: 1fr;
  }

  .report-auth {
    grid-template-columns: 1fr;
  }
}
</style>
