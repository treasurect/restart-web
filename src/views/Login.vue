<script setup>
import { ref } from "vue";
import { getTokenOrCreate } from "../api/user";
import { saveToken } from "../api/request";
import { useRouter } from "vue-router";

const router = useRouter();

const username = ref("");
const password = ref("");
const message = ref("");
const loading = ref(false);
const showPassword = ref(false);

async function login() {
  if (username.value.trim() === "") {
    message.value = "请输入用户名";
    return;
  }

  if (
    password.value.trim() === "" ||
    password.value.length < 6 ||
    password.value.length > 18
  ) {
    message.value = "请输入符合规则的密码";
    return;
  }

  loading.value = true;
  message.value = "正在登录";

  try {
    const result = await getTokenOrCreate(
      username.value.trim(),
      password.value.trim()
    );

    if (result.code === 200) {
      const token = result.data.token;

      saveToken(token);
      message.value = "登录成功";

      await router.push("/");
    } else {
      message.value = result.message || "登录请求失败";
    }
  } catch (error) {
    message.value = error.message || "登录请求失败";
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <div class="login-page">

    <!-- 背景装饰 -->
    <div class="background">
      <div class="light-orb"></div>
      <div class="cube cube-left"></div>
      <div class="cube cube-right"></div>
      <div class="cube cube-top"></div>
      <div class="wave wave-one"></div>
      <div class="wave wave-two"></div>
    </div>

    <!-- 登录主体 -->
    <div class="login-container">
      <div class="login-card">

        <!-- 品牌 -->
        <div class="brand">
          <div class="brand-logo">
            <svg viewBox="0 0 64 64" fill="none">
              <path
                d="M12 12L48 52"
                stroke="url(#logoGradient)"
                stroke-width="14"
                stroke-linecap="round"
              />
              <path
                d="M48 12L12 52"
                stroke="url(#logoGradient)"
                stroke-width="14"
                stroke-linecap="round"
              />
              <defs>
                <linearGradient
                  id="logoGradient"
                  x1="10"
                  y1="10"
                  x2="54"
                  y2="54"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stop-color="#398BFF" />
                  <stop offset="1" stop-color="#6545E8" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <span class="brand-name">Treasure</span>
        </div>

        <div class="brand-subtitle">
          AI 让数字化更简单
        </div>

        <!-- 登录表单 -->
        <form class="login-form" @submit.prevent="login">

          <!-- 用户名 -->
          <div class="input-wrapper">
            <span class="input-icon">
              <svg viewBox="0 0 24 24" fill="none">
                <circle
                  cx="12"
                  cy="8"
                  r="4"
                  stroke="currentColor"
                  stroke-width="1.8"
                />
                <path
                  d="M4 20C4 16.5 7.5 14 12 14C16.5 14 20 16.5 20 20"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                />
              </svg>
            </span>

            <input
              v-model="username"
              type="text"
              placeholder="请输入用户名"
              autocomplete="username"
              :disabled="loading"
            />
          </div>

          <!-- 密码 -->
          <div class="input-wrapper">
            <span class="input-icon">
              <svg viewBox="0 0 24 24" fill="none">
                <rect
                  x="5"
                  y="10"
                  width="14"
                  height="11"
                  rx="2"
                  stroke="currentColor"
                  stroke-width="1.8"
                />
                <path
                  d="M8 10V7a4 4 0 018 0v3"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                />
                <circle cx="12" cy="15" r="1.3" fill="currentColor" />
              </svg>
            </span>

            <input
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              placeholder="请输入密码"
              autocomplete="current-password"
              :disabled="loading"
              @keyup.enter="login"
            />

            <!-- 密码显示切换 -->
            <button
              type="button"
              class="password-toggle"
              @click="showPassword = !showPassword"
            >
              <svg
                v-if="!showPassword"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M2 12S5.5 5 12 5s10 7 10 7-3.5 7-10 7S2 12 2 12Z"
                  stroke="currentColor"
                  stroke-width="1.7"
                />
                <circle
                  cx="12"
                  cy="12"
                  r="3"
                  stroke="currentColor"
                  stroke-width="1.7"
                />
              </svg>

              <svg
                v-else
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M3 3L21 21M10.6 10.6a2 2 0 002.8 2.8"
                  stroke="currentColor"
                  stroke-width="1.7"
                  stroke-linecap="round"
                />
                <path
                  d="M9.9 5.2A10.5 10.5 0 0112 5c6.5 0 10 7 10 7s-3.5 7-10 7c-1 0-2-.2-2.9-.5"
                  stroke="currentColor"
                  stroke-width="1.7"
                  stroke-linecap="round"
                />
              </svg>
            </button>
          </div>

          <!-- 登录提示 -->
          <div
            v-if="message"
            class="message"
            :class="{
              'message-success': message === '登录成功',
              'message-loading': loading,
              'message-error': !loading && message !== '登录成功'
            }"
          >
            {{ message }}
          </div>

          <!-- 登录按钮 -->
          <button
            type="submit"
            class="login-button"
            :disabled="loading"
          >
            {{ loading ? "登录中..." : "登录" }}
          </button>

        </form>

        <!-- 底部 -->
        <div class="footer">
          © {{ new Date().getFullYear() }} Treasure. All rights reserved.
        </div>

      </div>
    </div>
  </div>
</template>

<style scoped>
* {
  box-sizing: border-box;
}

.login-page {
  position: relative;
  width: 100%;
  min-height: 100vh;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(
    135deg,
    #f5f8ff 0%,
    #e8efff 45%,
    #dce8ff 100%
  );
  font-family:
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    "PingFang SC",
    "Microsoft YaHei",
    sans-serif;
}

/* 背景 */
.background {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}

.light-orb {
  position: absolute;
  width: 850px;
  height: 850px;
  top: -420px;
  right: -150px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(87, 146, 255, 0.2),
    transparent 70%
  );
}

.wave {
  position: absolute;
  width: 150%;
  height: 360px;
  left: -25%;
  bottom: -260px;
  border-radius: 50%;
  transform: rotate(-8deg);
}

.wave-one {
  background: rgba(255, 255, 255, 0.75);
  box-shadow: 0 -25px 80px rgba(77, 135, 255, 0.12);
}

.wave-two {
  bottom: -300px;
  background: rgba(116, 165, 255, 0.15);
}

/* 装饰立方体 */
.cube {
  position: absolute;
  width: 110px;
  height: 110px;
  background: linear-gradient(
    135deg,
    rgba(115, 170, 255, 0.23),
    rgba(255, 255, 255, 0.08)
  );
  border: 1px solid rgba(255, 255, 255, 0.35);
  transform: rotate(30deg) skew(-5deg);
}

.cube-left {
  left: 10%;
  top: 38%;
}

.cube-right {
  right: 10%;
  top: 36%;
  width: 150px;
  height: 150px;
}

.cube-top {
  right: 3%;
  top: 20%;
  width: 75px;
  height: 75px;
}

/* 登录容器 */
.login-container {
  position: relative;
  z-index: 2;
  width: 100%;
  padding: 30px 20px;
  display: flex;
  justify-content: center;
}

.login-card {
  width: 560px;
  max-width: 100%;
  padding: 65px 46px 35px;
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.84);
  border: 1px solid rgba(255, 255, 255, 0.85);
  box-shadow:
    0 25px 70px rgba(75, 112, 190, 0.16),
    0 5px 20px rgba(90, 130, 200, 0.06);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
}

/* 品牌 */
.brand {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
}

.brand-logo {
  width: 64px;
  height: 64px;
}

.brand-logo svg {
  width: 100%;
  height: 100%;
}

.brand-name {
  font-family:
    "Kaiti SC",
    "STKaiti",
    "KaiTi",
    "楷体",
    serif;
  font-size: 44px;
  font-weight: 600;
  letter-spacing: 1px;
  color: #192440;
}

.brand-subtitle {
  text-align: center;
  margin-top: 18px;
  margin-bottom: 48px;
  color: #929bad;
  font-size: 18px;
  letter-spacing: 2px;
}

/* 表单 */
.login-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* 输入框 */
.input-wrapper {
  height: 60px;
  display: flex;
  align-items: center;
  padding: 0 18px;
  border: 1px solid #e2e7f0;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.72);
  transition: all 0.25s ease;
}

.input-wrapper:focus-within {
  border-color: #548dff;
  box-shadow: 0 0 0 4px rgba(67, 129, 255, 0.1);
  background: #fff;
}

.input-wrapper:has(input:disabled) {
  opacity: 0.7;
}

.input-icon {
  width: 22px;
  height: 22px;
  flex-shrink: 0;
  color: #69768e;
  margin-right: 15px;
}

.input-icon svg {
  width: 100%;
  height: 100%;
}

.input-wrapper input {
  flex: 1;
  min-width: 0;
  height: 100%;
  border: none;
  outline: none;
  background: transparent;
  font-size: 16px;
  color: #25314b;
}

.input-wrapper input::placeholder {
  color: #a6adba;
}

/* 密码按钮 */
.password-toggle {
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: transparent;
  color: #929bad;
  cursor: pointer;
  padding: 4px;
}

.password-toggle svg {
  width: 21px;
  height: 21px;
}

/* 消息提示 */
.message {
  min-height: 18px;
  font-size: 13px;
  padding-left: 5px;
}

.message-error {
  color: #e34d59;
}

.message-success {
  color: #20a66a;
}

.message-loading {
  color: #5288f5;
}

/* 登录按钮 */
.login-button {
  width: 100%;
  height: 60px;
  margin-top: 4px;
  border: none;
  border-radius: 30px;
  background: linear-gradient(
    105deg,
    #398cff 0%,
    #3260f5 100%
  );
  color: #fff;
  font-size: 18px;
  font-weight: 600;
  letter-spacing: 2px;
  cursor: pointer;
  box-shadow: 0 10px 25px rgba(55, 111, 245, 0.22);
  transition: all 0.25s ease;
}

.login-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 14px 30px rgba(55, 111, 245, 0.32);
}

.login-button:active:not(:disabled) {
  transform: scale(0.99);
}

.login-button:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

/* 底部 */
.footer {
  margin-top: 48px;
  text-align: center;
  color: #a5adbd;
  font-size: 12px;
  letter-spacing: 0.5px;
}

/* 移动端 */
@media (max-width: 600px) {
  .login-container {
    padding: 20px;
  }

  .login-card {
    padding: 48px 25px 28px;
    border-radius: 20px;
  }

  .brand-logo {
    width: 50px;
    height: 50px;
  }

  .brand-name {
    font-size: 34px;
  }

  .brand-subtitle {
    font-size: 15px;
    margin-bottom: 36px;
  }

  .input-wrapper {
    height: 54px;
    border-radius: 14px;
  }

  .login-button {
    height: 54px;
  }

  .cube {
    opacity: 0.5;
  }
}
</style>
