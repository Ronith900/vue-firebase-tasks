<script setup>
import { ref, onMounted } from "vue";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase";

import LoginButton from "./components/LoginButton.vue";
import Dashboard from "./components/Dashboard.vue";

const user = ref(null);

onMounted(() => {
  onAuthStateChanged(auth, (u) => {
    user.value = u;
    console.log("user", user.value);
  });
});
</script>

<template>
  <LoginButton :user="user" />
  <Dashboard v-if="user" :user="user" />
</template>
