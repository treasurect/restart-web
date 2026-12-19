<script setup>
import { computed } from "vue";

defineOptions({
  name: "ChatTip"
});

const props = defineProps({
  visible: {
    type: Boolean,
    default: true
  },
  message: {
    type: String,
    default: "这里可以补充 AI 使用提示。"
  }
});

defineEmits(["close"]);

const URL_PATTERN = /(https?:\/\/[^\s]+|www\.[^\s]+)/gi;

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function renderLine(line) {
  let text = escapeHtml(line);
  let isHeading = false;

  if (text.startsWith("#")) {
    isHeading = true;
    text = text.slice(1).trimStart();
  }

  text = text.replace(URL_PATTERN, (url) => {
    const href = /^www\./i.test(url) ? `https://${url}` : url;
    return `<a href="${href}" target="_blank" rel="noopener noreferrer">${url}</a>`;
  });

  return isHeading ? `<strong>${text}</strong>` : text;
}

const renderedMessage = computed(() => {
  const value = String(props.message ?? "");

  return value
    .replace(/\\n/g, "\n")
    .split(/\r?\n/)
    .map(renderLine)
    .join("<br>");
});
</script>

<template>
  <div v-if="visible" class="chat-tip" role="note">
    <div class="chat-tip-title">Tips</div>
    <p class="chat-tip-message" v-html="renderedMessage" />
    <button
      class="chat-tip-close"
      type="button"
      aria-label="关闭提示"
      @click="$emit('close')"
    >
      ×
    </button>
  </div>
</template>

<style scoped>
.chat-tip {
  position: absolute;
  z-index: 15;
  left: 16px;
  bottom: 132px;
  box-sizing: border-box;
  max-width: min(360px, calc(100% - 32px));
  padding: 14px 42px 14px 16px;
  color: #fff;
  background:
    linear-gradient(135deg, rgb(91 108 255 / 92%), rgb(139 92 246 / 92%)),
    linear-gradient(135deg, #5b6cff, #8b5cf6);
  border: 1px solid rgb(255 255 255 / 32%);
  border-radius: 16px;
  box-shadow: 0 14px 36px rgb(91 108 255 / 24%);
  backdrop-filter: blur(14px);
}

.chat-tip-title {
  margin-bottom: 7px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 1px;
  opacity: 0.88;
}

.chat-tip-message {
  margin: 0;
  font-size: 13px;
  line-height: 1.6;
  word-break: break-word;
}

.chat-tip-message :deep(a) {
  color: #fff;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 2px;
}

.chat-tip-close {
  position: absolute;
  top: 10px;
  right: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  color: #fff;
  background: rgb(255 255 255 / 16%);
  border: 0;
  border-radius: 50%;
  cursor: pointer;
  font-size: 20px;
  line-height: 1;
  transition: background 0.2s ease;
}

.chat-tip-close:hover {
  background: rgb(255 255 255 / 28%);
}

@media (max-width: 767px) {
  .chat-tip {
    left: 10px;
    bottom: 122px;
    max-width: calc(100% - 20px);
    padding: 12px 40px 12px 14px;
    border-radius: 14px;
  }
}
</style>
