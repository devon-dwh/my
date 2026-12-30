<script setup lang="ts">
import {
  Binary,
  Braces,
  Clock,
  Copy,
  Fingerprint,
  Globe,
  RefreshCw,
  ShieldCheck,
  Wifi,
} from "@lucide/vue";
import { gsap } from "gsap";
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from "vue";
import { RouterLink } from "vue-router";
import { toast } from "vue-sonner";
import { getApiBaseUrl } from "../services/adminAuthService";

type ToolTab = "network" | "json" | "time" | "codec" | "hash";

interface NetworkInspectData {
  ip: string;
  country: string;
  region: string;
  city: string;
  postalCode: string;
  latitude: number | null;
  longitude: number | null;
  timezone: string;
  asn: number | null;
  asOrganization: string;
  colo: string;
  httpProtocol: string;
  tlsVersion: string;
  continent: string;
  serverTime: string;
}

interface ProbeNode {
  id: string;
  name: string;
  group: "domestic" | "global";
  url: string;
  status: "idle" | "testing" | "ok" | "fail";
  rttMs: number | null;
}

const COLO_MAP: Record<string, string> = {
  HKG: "中国香港",
  SIN: "新加坡",
  NRT: "日本东京",
  KIX: "日本大阪",
  ICN: "韩国首尔",
  TPE: "中国台北",
  SJC: "美国圣何塞",
  LAX: "美国洛杉矶",
  SEA: "美国西雅图",
  ORD: "美国芝加哥",
  IAD: "美国阿什本",
  LHR: "英国伦敦",
  FRA: "德国法兰克福",
  AMS: "荷兰阿姆斯特丹",
  CDG: "法国巴黎",
  SYD: "澳大利亚悉尼",
};

const rootRef = ref<HTMLElement | null>(null);
const activeTab = ref<ToolTab>("network");

// Network Inspect
const netData = ref<NetworkInspectData | null>(null);
const netLoading = ref(false);
const netError = ref("");
const edgeRttMs = ref<number | null>(null);
const browserTz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
const browserLang = typeof navigator !== "undefined" ? navigator.language : "";

const probeNodes = ref<ProbeNode[]>([
  { id: "ali-sh", name: "阿里云 · 上海", group: "domestic", url: "https://oss-cn-shanghai.aliyuncs.com/", status: "idle", rttMs: null },
  { id: "tx-gz", name: "腾讯云 · 广州", group: "domestic", url: "https://cos.ap-guangzhou.myqcloud.com/", status: "idle", rttMs: null },
  { id: "ali-hk", name: "阿里云 · 香港", group: "domestic", url: "https://oss-cn-hongkong.aliyuncs.com/", status: "idle", rttMs: null },
  { id: "aws-tyo", name: "海外 · 东京节点", group: "global", url: "https://dynamodb.ap-northeast-1.amazonaws.com/ping", status: "idle", rttMs: null },
  { id: "gh", name: "GitHub", group: "global", url: "https://github.com/favicon.ico", status: "idle", rttMs: null },
  { id: "gg", name: "Google", group: "global", url: "https://www.google.com/generate_204", status: "idle", rttMs: null },
]);
const probingAll = ref(false);

// JSON
const jsonInput = ref('{\n  "name": "Devon",\n  "stack": ["Vue 3", "TypeScript", "GSAP"],\n  "active": true\n}');
const jsonOutput = ref("");
const jsonError = ref("");

// Timestamp
const nowMs = ref(Date.now());
const tsInput = ref(String(Math.floor(Date.now() / 1000)));
const dateInput = ref(new Date().toISOString().slice(0, 19).replace("T", " "));
let clockTimer = 0;

// Codec & JWT
const codecMode = ref<"base64" | "url" | "jwt">("base64");
const codecInput = ref("");
const codecOutput = ref("");
const codecError = ref("");

// Hash & UUID
const hashInput = ref("jisoolove.top");
const sha256Hex = ref("");
const uuids = ref<string[]>([]);

let mm: gsap.MatchMedia | null = null;

const copyText = async (text: string, label = "已复制") => {
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    toast.success(label);
  } catch {
    toast.error("复制失败");
  }
};

// Network Inspect actions
const coloDisplay = computed(() => {
  const code = netData.value?.colo?.toUpperCase() || "";
  if (!code) return "-";
  return COLO_MAP[code] ? `${code} · ${COLO_MAP[code]}` : code;
});

const locationDisplay = computed(() => {
  if (!netData.value) return "-";
  return [netData.value.country, netData.value.region, netData.value.city].filter(Boolean).join(" / ") || "未知";
});

const tzVerdict = computed(() => {
  if (!netData.value?.timezone || !browserTz) return null;
  if (netData.value.timezone === browserTz) {
    return {
      status: "match" as const,
      title: "时区与出口一致",
      detail: `浏览器 (${browserTz}) 与网络出口时区一致`,
    };
  }
  return {
    status: "diff" as const,
    title: "检测到跨境代理 / 分流",
    detail: `浏览器为 ${browserTz}，但边缘出口位于 ${netData.value.timezone}`,
  };
});

const maxProbeRtt = computed(() => {
  const vals = probeNodes.value.map((n) => n.rttMs ?? 0).filter((v) => v > 0);
  return Math.max(120, ...vals);
});

const fetchNetworkInspect = async () => {
  netLoading.value = true;
  netError.value = "";
  const t0 = performance.now();
  try {
    const res = await fetch(`${getApiBaseUrl()}/api/network/inspect`, { cache: "no-store" });
    edgeRttMs.value = Math.round(performance.now() - t0);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const payload = await res.json() as { success: boolean; data?: NetworkInspectData; error?: string };
    if (payload.success && payload.data) {
      netData.value = payload.data;
    } else {
      netError.value = payload.error || "未能获取边缘网络信息";
    }
  } catch {
    netError.value = "本地预览环境暂无法读取边缘网关信息，线上环境自动展示完整出口详情";
  } finally {
    netLoading.value = false;
  }
};

const measureUrl = async (url: string, timeoutMs = 2800): Promise<number | null> => {
  const ctrl = new AbortController();
  const timer = window.setTimeout(() => ctrl.abort(), timeoutMs);
  const full = `${url}${url.includes("?") ? "&" : "?"}t=${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const t0 = performance.now();
  try {
    await fetch(full, {
      method: "HEAD",
      mode: "no-cors",
      cache: "no-store",
      credentials: "omit",
      referrerPolicy: "no-referrer",
      signal: ctrl.signal,
    });
    return Math.round(performance.now() - t0);
  } catch {
    return null;
  } finally {
    window.clearTimeout(timer);
  }
};

const runConnectivityCheck = async () => {
  if (probingAll.value) return;
  probingAll.value = true;
  for (const node of probeNodes.value) {
    node.status = "testing";
    node.rttMs = null;
  }

  await Promise.all(
    probeNodes.value.map(async (node) => {
      // Warmup request then timed sample for cleaner latency reading
      const first = await measureUrl(node.url, 2600);
      if (first === null) {
        node.status = "fail";
        node.rttMs = null;
        return;
      }
      const second = await measureUrl(node.url, 2600);
      node.rttMs = second !== null ? Math.min(first, second) : first;
      node.status = "ok";
    }),
  );
  probingAll.value = false;
};

const refreshNetworkAll = async () => {
  await Promise.all([fetchNetworkInspect(), runConnectivityCheck()]);
};

// JSON actions
const formatJson = (indent = 2) => {
  jsonError.value = "";
  try {
    const parsed = JSON.parse(jsonInput.value);
    jsonOutput.value = JSON.stringify(parsed, null, indent);
  } catch (err) {
    jsonError.value = (err as Error).message;
  }
};

// Timestamp conversions
const parsedTsResult = computed(() => {
  const raw = tsInput.value.trim();
  if (!raw || !/^-?\d+$/.test(raw)) return "请输入有效整数时间戳";
  const num = Number(raw);
  const ms = Math.abs(num) < 1e12 ? num * 1000 : num;
  const d = new Date(ms);
  if (Number.isNaN(d.getTime())) return "超出日期范围";
  return `${d.toLocaleString("zh-CN", { hour12: false })}  ·  ISO: ${d.toISOString()}`;
});

const parsedDateResult = computed(() => {
  const d = new Date(dateInput.value.trim().replace(" ", "T"));
  if (Number.isNaN(d.getTime())) return null;
  return {
    sec: Math.floor(d.getTime() / 1000),
    ms: d.getTime(),
  };
});

// Codec actions
const encodeCodec = () => {
  codecError.value = "";
  try {
    if (codecMode.value === "base64") {
      const bytes = new TextEncoder().encode(codecInput.value);
      let bin = "";
      bytes.forEach((b) => { bin += String.fromCharCode(b); });
      codecOutput.value = btoa(bin);
    } else if (codecMode.value === "url") {
      codecOutput.value = encodeURIComponent(codecInput.value);
    } else {
      decodeCodec();
    }
  } catch (err) {
    codecError.value = (err as Error).message;
  }
};

const decodeCodec = () => {
  codecError.value = "";
  try {
    if (codecMode.value === "base64") {
      const bin = atob(codecInput.value.trim());
      const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
      codecOutput.value = new TextDecoder().decode(bytes);
    } else if (codecMode.value === "url") {
      codecOutput.value = decodeURIComponent(codecInput.value.trim());
    } else {
      const parts = codecInput.value.trim().split(".");
      if (parts.length < 2) throw new Error("请输入有效的 JWT（三段以 . 分隔）");
      const decodePart = (seg: string) => {
        const padded = seg.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(seg.length / 4) * 4, "=");
        const bin = atob(padded);
        const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
        return JSON.parse(new TextDecoder().decode(bytes));
      };
      codecOutput.value = JSON.stringify(
        { header: decodePart(parts[0]), payload: decodePart(parts[1]) },
        null,
        2,
      );
    }
  } catch (err) {
    codecError.value = (err as Error).message;
  }
};

// Hash & UUID
const computeSha256 = async () => {
  try {
    const data = new TextEncoder().encode(hashInput.value);
    const digest = await crypto.subtle.digest("SHA-256", data);
    sha256Hex.value = Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
  } catch {
    sha256Hex.value = "当前环境不支持 Web Crypto";
  }
};

const generateUuids = () => {
  uuids.value = Array.from({ length: 5 }, () => crypto.randomUUID());
};

const animatePanel = async () => {
  await nextTick();
  mm?.revert();
  if (!rootRef.value) return;
  mm = gsap.matchMedia();
  mm.add(
    { reduce: "(prefers-reduced-motion: reduce)" },
    (ctx) => {
      if (ctx.conditions?.reduce) return;
      gsap.from(".tool-stage", {
        y: 12,
        autoAlpha: 0,
        duration: 0.34,
        ease: "power2.out",
        clearProps: "all",
      });
    },
    rootRef.value,
  );
};

watch(activeTab, () => animatePanel());
watch(hashInput, () => computeSha256());

onMounted(() => {
  formatJson(2);
  computeSha256();
  generateUuids();
  refreshNetworkAll();
  clockTimer = window.setInterval(() => {
    nowMs.value = Date.now();
  }, 1000);
  animatePanel();
});

onUnmounted(() => {
  window.clearInterval(clockTimer);
  mm?.revert();
});
</script>

<template>
  <div ref="rootRef" class="page-shell">
    <div class="container">
      <header class="page-head">
        <div class="page-title-group">
          <h1 class="page-title">工具</h1>
          <span class="page-meta mono">网络体检 · 离线开发小工具</span>
        </div>
        <div v-if="activeTab === 'network'" class="page-actions">
          <RouterLink class="btn btn-secondary btn-sm" to="/locate">
            <Globe :size="14" :stroke-width="1.8" />
            <span>3D 光速定位</span>
          </RouterLink>
          <button class="btn btn-sm" type="button" :disabled="netLoading || probingAll" @click="refreshNetworkAll">
            <RefreshCw :size="13" :stroke-width="1.8" :class="{ spin: netLoading || probingAll }" />
            <span>重新检测</span>
          </button>
        </div>
      </header>

      <div class="tool-tabs">
        <button type="button" class="chip" :class="{ active: activeTab === 'network' }" @click="activeTab = 'network'">
          <Wifi :size="14" :stroke-width="1.8" />
          <span>网络体检</span>
        </button>
        <button type="button" class="chip" :class="{ active: activeTab === 'json' }" @click="activeTab = 'json'">
          <Braces :size="14" :stroke-width="1.8" />
          <span>JSON 格式化</span>
        </button>
        <button type="button" class="chip" :class="{ active: activeTab === 'time' }" @click="activeTab = 'time'">
          <Clock :size="14" :stroke-width="1.8" />
          <span>时间戳转换</span>
        </button>
        <button type="button" class="chip" :class="{ active: activeTab === 'codec' }" @click="activeTab = 'codec'">
          <Binary :size="14" :stroke-width="1.8" />
          <span>编解码 / JWT</span>
        </button>
        <button type="button" class="chip" :class="{ active: activeTab === 'hash' }" @click="activeTab = 'hash'">
          <Fingerprint :size="14" :stroke-width="1.8" />
          <span>SHA-256 / UUID</span>
        </button>
      </div>

      <!-- Network Inspect Panel -->
      <section v-if="activeTab === 'network'" class="tool-stage net-layout">
        <div class="surface net-card">
          <div class="tool-bar">
            <div class="net-card-title">
              <ShieldCheck :size="16" :stroke-width="1.8" />
              <h2>边缘出口透视</h2>
            </div>
            <button
              v-if="netData?.ip"
              class="btn btn-secondary btn-sm"
              type="button"
              @click="copyText(netData.ip, '已复制公网 IP')"
            >
              <Copy :size="13" :stroke-width="1.8" />
              <span>复制 IP</span>
            </button>
          </div>

          <p v-if="netError" class="net-notice">{{ netError }}</p>

          <dl class="net-grid">
            <div class="net-item">
              <dt>公网出口 IP</dt>
              <dd class="mono tabular">{{ netData?.ip || "-" }}</dd>
            </div>
            <div class="net-item">
              <dt>归属地区</dt>
              <dd>{{ locationDisplay }}</dd>
            </div>
            <div class="net-item">
              <dt>ASN / 运营商</dt>
              <dd class="mono">
                {{ netData?.asn ? `AS${netData.asn}` : "-" }}
                <span v-if="netData?.asOrganization" class="net-org">{{ netData.asOrganization }}</span>
              </dd>
            </div>
            <div class="net-item">
              <dt>边缘接入机房</dt>
              <dd class="mono">{{ coloDisplay }}</dd>
            </div>
            <div class="net-item">
              <dt>边缘往返 / 协议</dt>
              <dd class="mono tabular">
                {{ edgeRttMs !== null ? `${edgeRttMs} ms` : "-" }}
                <span v-if="netData?.httpProtocol" class="net-org">{{ netData.httpProtocol }} · {{ netData.tlsVersion }}</span>
              </dd>
            </div>
            <div class="net-item">
              <dt>浏览器时区 / 语言</dt>
              <dd class="mono">{{ browserTz || "-" }} · {{ browserLang || "-" }}</dd>
            </div>
          </dl>

          <div
            v-if="tzVerdict"
            class="verdict-bar"
            :class="tzVerdict.status === 'match' ? 'verdict-ok' : 'verdict-warn'"
          >
            <strong>{{ tzVerdict.title }}</strong>
            <span class="mono">{{ tzVerdict.detail }}</span>
          </div>
        </div>

        <div class="surface net-card">
          <div class="tool-bar">
            <div class="net-card-title">
              <Wifi :size="16" :stroke-width="1.8" />
              <h2>国内 / 海外分流连通性测试</h2>
            </div>
            <span class="page-meta mono">仅浏览器本地发包测速</span>
          </div>

          <div class="probe-grid">
            <div v-for="node in probeNodes" :key="node.id" class="probe-item">
              <div class="probe-head">
                <span class="probe-name">
                  <i class="probe-dot" :class="`dot-${node.status}`" />
                  <strong>{{ node.name }}</strong>
                </span>
                <span class="mono tabular probe-rtt" :class="{ fail: node.status === 'fail' }">
                  {{
                    node.status === "testing"
                      ? "测速中…"
                      : node.status === "fail"
                        ? "不可达 / 超时"
                        : node.rttMs !== null
                          ? `${node.rttMs} ms`
                          : "-"
                  }}
                </span>
              </div>
              <div class="probe-track">
                <span
                  class="probe-fill"
                  :class="{ fail: node.status === 'fail' }"
                  :style="{
                    width:
                      node.status === 'ok' && node.rttMs !== null
                        ? `${Math.min(100, Math.max(8, (node.rttMs / maxProbeRtt) * 100))}%`
                        : '0%',
                  }"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- JSON Panel -->
      <section v-else-if="activeTab === 'json'" class="surface tool-stage">
        <div class="tool-bar">
          <button class="btn btn-sm" type="button" @click="formatJson(2)">格式化 (2 空格)</button>
          <button class="btn btn-secondary btn-sm" type="button" @click="formatJson(0)">压缩单行</button>
          <button class="btn btn-secondary btn-sm" type="button" @click="copyText(jsonOutput, '已复制 JSON')">
            <Copy :size="13" :stroke-width="1.8" />
            <span>复制结果</span>
          </button>
        </div>
        <p v-if="jsonError" class="tool-err mono">{{ jsonError }}</p>
        <div class="split-grid">
          <textarea v-model="jsonInput" class="mono code-area" rows="12" placeholder="粘贴 JSON…" />
          <textarea :value="jsonOutput" class="mono code-area" rows="12" readonly placeholder="输出结果" />
        </div>
      </section>

      <!-- Timestamp Panel -->
      <section v-else-if="activeTab === 'time'" class="surface tool-stage">
        <div class="now-banner">
          <div>
            <span class="mini-label">当前 Unix 秒</span>
            <strong class="mono tabular">{{ Math.floor(nowMs / 1000) }}</strong>
          </div>
          <div>
            <span class="mini-label">当前毫秒</span>
            <strong class="mono tabular">{{ nowMs }}</strong>
          </div>
          <button
            class="btn btn-secondary btn-sm"
            type="button"
            @click="copyText(String(Math.floor(nowMs / 1000)), '已复制当前时间戳')"
          >
            <Copy :size="13" :stroke-width="1.8" />
            <span>复制秒级</span>
          </button>
        </div>

        <div class="split-grid">
          <div class="conv-box">
            <label class="mini-label">时间戳（秒或毫秒） → 本地时间</label>
            <input v-model="tsInput" class="mono" type="text" />
            <div class="conv-out mono">{{ parsedTsResult }}</div>
          </div>

          <div class="conv-box">
            <label class="mini-label">日期时间 → 时间戳</label>
            <input v-model="dateInput" class="mono" type="text" placeholder="YYYY-MM-DD HH:mm:ss" />
            <div v-if="parsedDateResult" class="conv-out mono tabular">
              秒：{{ parsedDateResult.sec }} · 毫秒：{{ parsedDateResult.ms }}
            </div>
            <div v-else class="conv-out">日期格式无法识别</div>
          </div>
        </div>
      </section>

      <!-- Codec Panel -->
      <section v-else-if="activeTab === 'codec'" class="surface tool-stage">
        <div class="tool-bar">
          <div class="chip-row">
            <button type="button" class="chip" :class="{ active: codecMode === 'base64' }" @click="codecMode = 'base64'">Base64</button>
            <button type="button" class="chip" :class="{ active: codecMode === 'url' }" @click="codecMode = 'url'">URL</button>
            <button type="button" class="chip" :class="{ active: codecMode === 'jwt' }" @click="codecMode = 'jwt'">JWT 解码</button>
          </div>
          <div class="tool-bar-right">
            <button v-if="codecMode !== 'jwt'" class="btn btn-sm" type="button" @click="encodeCodec">编码</button>
            <button class="btn btn-secondary btn-sm" type="button" @click="decodeCodec">解码</button>
            <button class="btn btn-secondary btn-sm" type="button" @click="copyText(codecOutput)">
              <Copy :size="13" :stroke-width="1.8" />
              <span>复制</span>
            </button>
          </div>
        </div>
        <p v-if="codecError" class="tool-err mono">{{ codecError }}</p>
        <div class="split-grid">
          <textarea v-model="codecInput" class="mono code-area" rows="9" placeholder="输入原文或待解码字符串…" />
          <textarea :value="codecOutput" class="mono code-area" rows="9" readonly placeholder="处理结果" />
        </div>
      </section>

      <!-- Hash & UUID Panel -->
      <section v-else class="surface tool-stage">
        <div class="conv-box">
          <label class="mini-label">实时 SHA-256 摘要</label>
          <textarea v-model="hashInput" class="mono code-area" rows="3" placeholder="输入任意文本…" />
          <div class="hash-result">
            <code class="mono">{{ sha256Hex }}</code>
            <button class="btn btn-secondary btn-sm" type="button" @click="copyText(sha256Hex, '已复制 SHA-256')">
              <Copy :size="13" :stroke-width="1.8" />
              <span>复制</span>
            </button>
          </div>
        </div>

        <div class="uuid-section">
          <div class="tool-bar">
            <span class="mini-label">随机 UUID v4</span>
            <button class="btn btn-secondary btn-sm" type="button" @click="generateUuids">
              <RefreshCw :size="13" :stroke-width="1.8" />
              <span>重新生成</span>
            </button>
          </div>
          <ul class="uuid-list">
            <li v-for="id in uuids" :key="id" class="uuid-row">
              <code class="mono">{{ id }}</code>
              <button class="btn btn-ghost btn-sm" type="button" @click="copyText(id, '已复制 UUID')">复制</button>
            </li>
          </ul>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.spin {
  animation: spin 0.8s linear infinite;
}

.tool-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}

.tool-tabs .chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.tool-stage {
  padding: 20px;
  display: grid;
  gap: 16px;
}

.net-layout {
  padding: 0;
  gap: 16px;
}

.net-card {
  padding: 20px 22px;
  display: grid;
  gap: 16px;
}

.net-card-title {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.net-card-title h2 {
  font-size: 1rem;
  font-weight: 700;
}

.net-notice {
  padding: 10px 14px;
  border-radius: var(--radius-xs);
  border: 1px solid var(--warning-border);
  background-color: var(--warning-bg);
  color: var(--warning);
  font-size: 0.82rem;
}

.net-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}

.net-item {
  padding: 12px 14px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border);
  background-color: var(--bg);
  display: grid;
  gap: 4px;
}

.net-item dt {
  font-size: 0.74rem;
  color: var(--ink-muted);
}

.net-item dd {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--ink);
  word-break: break-word;
}

.net-org {
  display: block;
  margin-top: 2px;
  font-size: 0.74rem;
  font-weight: 400;
  color: var(--ink-muted);
}

.verdict-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding: 11px 14px;
  border-radius: var(--radius-sm);
  font-size: 0.82rem;
}

.verdict-ok {
  border: 1px solid var(--success-border);
  background-color: var(--success-bg);
  color: var(--success);
}

.verdict-warn {
  border: 1px solid var(--warning-border);
  background-color: var(--warning-bg);
  color: var(--warning);
}

.probe-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.probe-item {
  padding: 12px 14px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border);
  background-color: var(--bg);
  display: grid;
  gap: 8px;
}

.probe-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-size: 0.82rem;
}

.probe-name {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.probe-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: var(--ink-muted);
}

.dot-ok {
  background-color: var(--led);
}

.dot-testing {
  background-color: var(--warning);
}

.dot-fail {
  background-color: var(--danger);
}

.probe-rtt {
  color: var(--accent);
  font-weight: 600;
  font-size: 0.78rem;
}

.probe-rtt.fail {
  color: var(--danger);
}

.probe-track {
  height: 5px;
  border-radius: 999px;
  background-color: var(--bg-subtle);
  overflow: hidden;
}

.probe-fill {
  display: block;
  height: 100%;
  border-radius: 999px;
  background-color: var(--accent);
  transition: width 320ms var(--ease-out);
}

.probe-fill.fail {
  background-color: var(--danger);
}

.tool-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

.tool-bar-right,
.chip-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.split-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.code-area {
  font-size: 0.82rem;
  line-height: 1.6;
  resize: vertical;
}

.tool-err {
  padding: 9px 12px;
  border-radius: var(--radius-xs);
  background-color: var(--danger-bg);
  color: var(--danger);
  font-size: 0.78rem;
}

.now-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  padding: 14px 16px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background-color: var(--bg);
}

.now-banner strong {
  display: block;
  margin-top: 3px;
  font-size: 1.15rem;
}

.mini-label {
  display: block;
  font-size: 0.75rem;
  color: var(--ink-muted);
  margin-bottom: 6px;
}

.conv-box {
  display: grid;
  gap: 8px;
}

.conv-out {
  padding: 10px 12px;
  border-radius: var(--radius-xs);
  border: 1px solid var(--border);
  background-color: var(--bg-subtle);
  font-size: 0.82rem;
  color: var(--ink-secondary);
  word-break: break-all;
}

.hash-result {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 12px;
  border-radius: var(--radius-xs);
  border: 1px solid var(--border);
  background-color: var(--bg-subtle);
}

.hash-result code {
  font-size: 0.78rem;
  word-break: break-all;
  color: var(--accent);
}

.uuid-section {
  display: grid;
  gap: 10px;
  padding-top: 12px;
  border-top: 1px solid var(--border);
}

.uuid-list {
  list-style: none;
  display: grid;
  gap: 6px;
}

.uuid-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 8px 12px;
  border-radius: var(--radius-xs);
  border: 1px solid var(--border);
  background-color: var(--bg);
  font-size: 0.8rem;
}

@media (max-width: 820px) {
  .net-grid,
  .probe-grid,
  .split-grid {
    grid-template-columns: 1fr;
  }
}
</style>
