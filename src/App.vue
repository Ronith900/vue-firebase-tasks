<script setup>
import { ref, onMounted } from "vue";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase";

import LoginButton from "./components/LoginButton.vue";
import Dashboard from "./components/Dashboard.vue";

const user = ref(null);
const authReady = ref(false);

onMounted(() => {
  onAuthStateChanged(auth, (u) => {
    user.value = u;
    authReady.value = true;
  });
});
</script>

<template>
  <div v-if="!authReady" class="fullPageSpinner">
    <div class="spinner"></div>
  </div>
  <div v-else>
    <LoginButton :user="user" />
    <Dashboard v-if="user" :user="user" />
  </div>
</template>
