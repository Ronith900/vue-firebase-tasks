<script setup>
import { login, logout } from "../firebase/auth";

defineProps({
  user: {
    type: Object,
    default: null,
  },
});
</script>
<template>
  <!-- NOT LOGGED IN → CENTERED PAGE -->
  <div v-if="!user" class="loginPage">
    <button class="loginBtnLarge" @click="login">Login with Google</button>
  </div>

  <!-- LOGGED IN → HEADER -->
  <header v-else class="appHeader">
    <div class="headerInner">
      <div class="brand">Tasks</div>

      <div class="userArea">
        <img :src="user.photoURL" alt="profile" />
        <span class="userName">{{ user.displayName }}</span>
        <button class="logoutBtn" @click="logout">Logout</button>
      </div>
    </div>
  </header>
</template>

<style scoped>
/* ===== Centered Login Page ===== */
.loginPage {
  min-height: 100vh; /* full screen */
  display: flex;
  align-items: center; /* vertical center */
  justify-content: center; /* horizontal center */
  background: #fafafa;
}

.loginBtnLarge {
  padding: 14px 24px;
  border-radius: 12px;
  border: none;
  background: #4285f4;
  color: white;
  font-weight: 800;
  font-size: 16px;
  cursor: pointer;
}

/* ===== Header (after login) ===== */
.appHeader {
  border-bottom: 1px solid #eee;
  background: #fff;
}

.headerInner {
  max-width: 900px;
  margin: 0 auto;
  padding: 12px 16px;

  display: flex;
  align-items: center;
  justify-content: space-between;
}

.brand {
  font-weight: 800;
  font-size: 18px;
}

.userArea {
  display: flex;
  align-items: center;
  gap: 12px;
}

.userArea img {
  width: 32px;
  height: 32px;
  border-radius: 50%;
}

.userName {
  font-weight: 600;
}

.logoutBtn {
  padding: 6px 12px;
  border-radius: 8px;
  border: 1px solid #ddd;
}
</style>
