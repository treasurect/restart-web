<script setup>
import { ref, onMounted } from 'vue';
import { getMomentList } from '@/api/moment';
import { isLogin } from '@/api/request';
import { useRouter } from 'vue-router';
import MomentItem from '@/components/MomentItem.vue';

defineOptions({
  name: "MomentsPage"
});

const router = useRouter()
const moments = ref([])
const loading = ref(false)
const errorMsg = ref("");

const curMenu = ref("all")
const menuList = [
  {
    key: 'all',
    name: '全部',
    icon: '◉',
    type: 'all'
  },
  {
    key: 'mine',
    name: '我的发布',
    icon: '●',
    type: 'mine'
  },
  {
    key: 'related',
    name: '与我有关',
    icon: '◎',
    type: 'related'
  },
  {
    key: 'latest',
    name: '最近发布',
    icon: '◷',
    type: 'latest'
  }
];

async function loadMoments(type = 'all') {
  if (!isLogin()) {
    await router.push("/login");
    return;
  }
  loading.value = true;
  errorMsg.value = "";
  try {
    const result = await getMomentList(1, 10, type);
    console.log("getMomentList", result)
    if (result.code === 200) {
      moments.value = result.data.momentList || [];
    } else {
      errorMsg.value = result.msg || " 获取朋友圈失败";
    }
  } catch (error) {
    errorMsg.value = error.msg || " 获取朋友圈失败";
  } finally {
    loading.value = false;
  }
}

async function onMenuClick(menu) {
  curMenu.value = menu.type
  await loadMoments(curMenu.value)
}

onMounted(() => { loadMoments(curMenu.value) })

</script>

<template>
  <div class="page">
    <nav class="filter-tabs">
      <button
        v-for="menu in menuList"
        :key="menu.key"
        class="filter-tab"
        :class="{ active: curMenu === menu.key }"
        type="button"
        @click="onMenuClick(menu)"
      >
        <span class="menu-icon">{{ menu.icon }}</span>
        <span class="menu-name">{{ menu.name }}</span>
      </button>
    </nav>

    <main class="content">
      <div class="header">
        <h1>{{ menuList.find(item => item.key === curMenu.type)?.name }}</h1>
      </div>
      <div v-if="loading" class="state">
        正在加载...
      </div>
      <div v-else-if="errorMsg" class="error">
        {{ errorMsg }}
      </div>
      <div v-else>
        <MomentItem v-for="moment in moments" :key="moment.id" :moment="moment" />
        <div v-if="moments.length === 0" class="empty">暂无朋友圈</div>
      </div>
    </main>
  </div>
</template>

<style scoped>
.page {
  width: 100%;
  max-width: 960px;
  margin: 0 auto;
}

.filter-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 22px;
}

.filter-tab {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 42px;
  padding: 0 16px;
  color: #7a8396;
  background: rgb(255 255 255 / 82%);
  border: 1px solid rgb(22 28 51 / 8%);
  border-radius: 999px;
  cursor: pointer;
  transition:
    color 0.2s ease,
    background 0.2s ease,
    border-color 0.2s ease;
}

.filter-tab:hover {
  color: #5b6cff;
  background: rgb(91 108 255 / 8%);
}

.filter-tab.active {
  color: #fff;
  background: linear-gradient(135deg, #5b6cff, #8b5cf6);
  border-color: transparent;
  box-shadow: 0 8px 18px rgb(91 108 255 / 20%);
}

.menu-icon {
  font-size: 16px;
  text-align: center;
}

.menu-name {
  font-size: 14px;
}

.content {
  padding: 24px;
  background: rgb(255 255 255 / 82%);
  border: 1px solid rgb(22 28 51 / 8%);
  border-radius: 16px;
  box-shadow: 0 12px 32px rgb(31 42 78 / 6%);
}

.header {
  margin-bottom: 20px;
}

.header h1 {
  margin: 0;
  color: #202433;
  font-size: 24px;
}

.state {
  margin: 50px auto;
  text-align: center;
  color: #999;
}

.error {
  margin: 30px auto;
  color: red;
}

.empty {
  margin: 50px auto;
  text-align: center;
  color: #999;
}

@media (max-width: 767px) {
  .filter-tabs {
    gap: 8px;
  }

  .filter-tab {
    min-height: 38px;
    padding: 0 12px;
  }

  .content {
    padding: 16px;
    border-radius: 12px;
  }
}
</style>
