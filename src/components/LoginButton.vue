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
    <div class="loginCard">
      <div class="loginTitle">Tasks</div>
      <div class="loginSubtitle">
        Sign in to manage your tasks across devices.
      </div>

      <button class="googleBtn" @click="login">
        <span class="googleIcon" aria-hidden="true">G</span>
        <span>Continue with Google</span>
      </button>

      <div class="loginFootnote">
        By continuing, you agree to our basic terms and privacy policy.
      </div>
    </div>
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
