<script setup>
import { useRouter, useRoute, RouterView } from "vue-router";
import { removeToken } from "@/api/request";
import AppDownload from "@/components/AppDownload.vue";

const router = useRouter();
const route = useRoute();

const cachedViews = [
  // "HomePage",
  "DataSourcePage",
  "AiChatPage",
  "AgentChatPage",
  "MomentsPage",
  "AlbumPage",
  "ProfilePage"
];

const tabs = [

  { name: "知识库", path: "/data-source" },
  { name: "AI助理", path: "/ai-chat" },
  { name: "Agent事务", path: "/ai-agent-chat" },
  { name: "圈子", path: "/moments" },
  { name: "册集", path: "/album" },
  { name: "我的", path: "/profile" }
];

function logout() {
  localStorage.clear();
  removeToken();
  router.push("/login");
}
</script>

<template>
  <div class="layout">
    <header class="header">
      <div class="logo">Treasure</div>

      <nav class="tabs">
        <RouterLink
          v-for="tab in tabs"
          :key="tab.path"
          :to="tab.path"
          class="tab"
          :class="{ active: route.path === tab.path }"
        >
          {{ tab.name }}
        </RouterLink>
      </nav>

      <AppDownload />
      <button class="logout" @click="logout">
        退出登录
      </button>
    </header>

    <main class="content">
      <RouterView v-slot="{ Component }">
        <KeepAlive :include="cachedViews">
          <component :is="Component" />
        </KeepAlive>
      </RouterView>
    </main>
  </div>
</template>

<style scoped>
.layout {
  min-height: 100vh;
  background: #f5f6fa;
}

.header {
  height: 64px;
  padding: 0 32px;
  background: white;
  border-bottom: 1px solid #eee;
  display: flex;
  align-items: center;
  gap: 40px;
}

.logo {
  font-size: 22px;
  font-weight: bold;
  color: #333;
}

.tabs {
  display: flex;
  height: 100%;
  gap: 28px;
}

.tab {
  display: flex;
  align-items: center;
  padding: 0 4px;
  color: #666;
  text-decoration: none;
  border-bottom: 3px solid transparent;
}

.tab:hover {
  color: #409eff;
}

.tab.active {
  color: #409eff;
  border-bottom-color: #409eff;
}

.logout {
  margin-left: auto;
  padding: 8px 14px;
  border: 1px solid #ddd;
  border-radius: 6px;
  background: white;
  cursor: pointer;
}

.content {
  padding: 24px;
}

@media (max-width: 600px) {
  .header {
    height: auto;
    min-height: 60px;
    padding: 12px;
    gap: 12px;
    flex-wrap: wrap;
  }

  .tabs {
    gap: 16px;
    height: 44px;
    order: 3;
    width: 100%;
    overflow-x: auto;
  }

  .content {
    padding: 12px;
  }
}
</style>
