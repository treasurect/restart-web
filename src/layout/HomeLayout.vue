<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from "vue";
import { RouterView, useRoute, useRouter } from "vue-router";
import { removeToken } from "@/api/request";
import AppDownload from "@/components/AppDownload.vue";

const router = useRouter();
const route = useRoute();
const drawerOpen = ref(false);

const cachedViews = [
  "AiChatPage",
  "AgentChatPage",
  "MomentsPage",
  "AlbumPage",
  "ProfilePage"
];

const tabs = [
  { name: "知识库", path: "/history/china" },
  { name: "AI助理", path: "/ai-chat" },
  { name: "Agent事务", path: "/ai-agent-chat" },
  { name: "圈子", path: "/moments" },
  { name: "册集", path: "/album" },
  // { name: "我的", path: "/profile" }
];

function isTabActive(tab) {
  if (tab.path === "/history/china") {
    return route.path.startsWith("/history");
  }

  return route.path === tab.path;
}

function closeDrawer() {
  drawerOpen.value = false;
}

function toggleDrawer() {
  drawerOpen.value = !drawerOpen.value;
}

function handleKeydown(event) {
  if (event.key === "Escape") {
    closeDrawer();
  }
}

function logout() {
  localStorage.clear();
  removeToken();
  closeDrawer();
  router.push("/login");
}

watch(
  () => route.path,
  () => closeDrawer()
);

onMounted(() => {
  window.addEventListener("keydown", handleKeydown);
});

onBeforeUnmount(() => {
  window.removeEventListener("keydown", handleKeydown);
});
</script>

<template>
  <div class="app-shell">
    <header class="top-header">
      <div class="header-inner">
        <RouterLink class="brand" :to="tabs[0].path" @click="closeDrawer">
          Treasure
        </RouterLink>

        <nav class="top-nav" aria-label="主导航">
          <RouterLink
            v-for="tab in tabs"
            :key="tab.path"
            :to="tab.path"
            class="nav-link"
            :class="{ active: isTabActive(tab) }"
            @click="closeDrawer"
          >
            {{ tab.name }}
          </RouterLink>
        </nav>

        <div class="header-actions">
          <AppDownload />
          <button class="logout-button" type="button" @click="logout">
            退出登录
          </button>
        </div>

        <button
          class="menu-button"
          type="button"
          aria-label="打开菜单"
          @click="toggleDrawer"
        >
          ☰
        </button>
      </div>
    </header>

    <transition name="drawer-fade">
      <div
        v-if="drawerOpen"
        class="drawer-scrim"
        @click.self="closeDrawer"
      />
    </transition>

    <aside class="drawer" :class="{ open: drawerOpen }">
      <div class="drawer-head">
        <span class="drawer-title">Treasure</span>
        <button
          class="drawer-close"
          type="button"
          aria-label="关闭菜单"
          @click="closeDrawer"
        >
          ×
        </button>
      </div>

      <nav class="drawer-nav" aria-label="移动端主导航">
        <RouterLink
          v-for="tab in tabs"
          :key="tab.path"
          :to="tab.path"
          class="drawer-link"
          :class="{ active: isTabActive(tab) }"
          @click="closeDrawer"
        >
          {{ tab.name }}
        </RouterLink>
      </nav>

      <div class="drawer-footer">
        <AppDownload />
        <button class="logout-button drawer-logout" type="button" @click="logout">
          退出登录
        </button>
      </div>
    </aside>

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
.app-shell {
  --header-height: 64px;
  --content-max-width: 1440px;
  --primary: #5b6cff;
  --primary-strong: #4f5de8;
  --primary-grad: linear-gradient(135deg, #5b6cff 0%, #8b5cf6 100%);
  --bg: #f5f7fb;
  --surface: rgb(255 255 255 / 82%);
  --text: #202433;
  --muted: #7a8396;
  --border: rgb(22 28 51 / 8%);
  min-height: 100vh;
  color: var(--text);
  background:
    radial-gradient(circle at 12% 0%, rgb(91 108 255 / 8%), transparent 32%),
    radial-gradient(circle at 92% 4%, rgb(139 92 246 / 8%), transparent 30%),
    var(--bg);
}

.top-header {
  position: fixed;
  z-index: 1000;
  top: 0;
  right: 0;
  left: 0;
  height: var(--header-height);
  background: var(--surface);
  border-bottom: 1px solid var(--border);
  box-shadow: 0 8px 28px rgb(31 42 78 / 6%);
  backdrop-filter: blur(18px);
}

.header-inner {
  display: flex;
  align-items: center;
  box-sizing: border-box;
  width: 100%;
  max-width: calc(var(--content-max-width) + 48px);
  height: 100%;
  margin: 0 auto;
  padding: 0 24px;
  gap: 20px;
}

.brand {
  flex: 0 0 auto;
  font-size: 20px;
  font-weight: 800;
  letter-spacing: 0.2px;
  text-decoration: none;
  white-space: nowrap;
  background: var(--primary-grad);
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
}

.top-nav {
  display: flex;
  flex: 1;
  min-width: 0;
  align-items: center;
  justify-content: center;
  gap: 6px;
  overflow: hidden;
}

.nav-link {
  flex: 0 1 auto;
  min-width: 0;
  overflow: hidden;
  padding: 9px 14px;
  color: var(--muted);
  font-size: 14px;
  text-decoration: none;
  text-overflow: ellipsis;
  white-space: nowrap;
  border-radius: 999px;
  transition:
    color 0.2s ease,
    background 0.2s ease,
    transform 0.2s ease;
}

.nav-link:hover {
  color: var(--primary);
  background: rgb(91 108 255 / 8%);
}

.nav-link.active {
  color: #fff;
  background: var(--primary-grad);
  box-shadow: 0 8px 18px rgb(91 108 255 / 24%);
}

.header-actions {
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 10px;
}

.logout-button {
  min-height: 36px;
  padding: 0 14px;
  color: var(--muted);
  background: rgb(255 255 255 / 55%);
  border: 1px solid var(--border);
  border-radius: 10px;
  cursor: pointer;
  white-space: nowrap;
  transition:
    color 0.2s ease,
    border-color 0.2s ease,
    background 0.2s ease;
}

.logout-button:hover {
  color: #e5484d;
  background: #fff5f5;
  border-color: rgb(229 72 77 / 24%);
}

.menu-button {
  display: none;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  margin-left: auto;
  color: var(--text);
  background: rgb(91 108 255 / 8%);
  border: 0;
  border-radius: 12px;
  cursor: pointer;
  font-size: 22px;
}

.content {
  box-sizing: border-box;
  width: 100%;
  max-width: var(--content-max-width);
  min-height: 100vh;
  margin: 0 auto;
  padding: calc(var(--header-height) + 24px) 24px 40px;
}

.drawer-scrim {
  position: fixed;
  z-index: 1100;
  inset: 0;
  background: rgb(15 20 35 / 45%);
  backdrop-filter: blur(2px);
}

.drawer {
  position: fixed;
  z-index: 1200;
  top: 0;
  right: 0;
  bottom: 0;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  width: min(82vw, 320px);
  padding: 20px;
  background: rgb(255 255 255 / 96%);
  box-shadow: -18px 0 48px rgb(15 20 35 / 18%);
  transform: translateX(100%);
  transition: transform 0.28s ease;
}

.drawer.open {
  transform: translateX(0);
}

.drawer-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.drawer-title {
  font-size: 20px;
  font-weight: 800;
  background: var(--primary-grad);
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
}

.drawer-close {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  color: var(--muted);
  background: #f3f5f9;
  border: 0;
  border-radius: 12px;
  cursor: pointer;
  font-size: 26px;
  line-height: 1;
}

.drawer-nav {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 28px;
}

.drawer-link {
  display: block;
  padding: 13px 14px;
  color: var(--text);
  font-size: 15px;
  text-decoration: none;
  border-radius: 12px;
  transition:
    color 0.2s ease,
    background 0.2s ease;
}

.drawer-link:hover {
  color: var(--primary);
  background: rgb(91 108 255 / 8%);
}

.drawer-link.active {
  color: #fff;
  background: var(--primary-grad);
}

.drawer-footer {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: auto;
  padding-top: 18px;
  border-top: 1px solid var(--border);
}

.drawer-logout {
  width: 100%;
}

.drawer-fade-enter-active,
.drawer-fade-leave-active {
  transition: opacity 0.2s ease;
}

.drawer-fade-enter-from,
.drawer-fade-leave-to {
  opacity: 0;
}

@media (min-width: 1024px) {
  .menu-button,
  .drawer,
  .drawer-scrim {
    display: none;
  }
}

@media (max-width: 1023px) {
  .top-nav,
  .header-actions {
    display: none;
  }

  .menu-button {
    display: inline-flex;
  }

  .header-inner {
    padding: 0 16px;
  }

  .content {
    padding: calc(var(--header-height) + 16px) 16px 24px;
  }
}

@media (max-width: 767px) {
  .app-shell {
    --header-height: 60px;
  }

  .header-inner {
    padding: 0 12px;
  }

  .brand {
    font-size: 18px;
  }

  .content {
    padding: calc(var(--header-height) + 12px) 12px 20px;
  }
}
</style>
