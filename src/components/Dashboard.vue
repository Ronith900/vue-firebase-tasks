<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import TaskInput from "./TaskInput.vue";
import TaskList from "./TaskList.vue";
import { fetchTasks } from "@/services/tasks";
const props = defineProps({
  user: { type: Object, required: true },
});

const tasks = ref([]);
const loading = ref(false);

async function refreshTasks() {
  tasks.value = await fetchTasks(props.user.uid);
}

onMounted(() => {
  refreshTasks();
});
</script>

<template>
  <TaskInput :uid="user.uid" @refresh="refreshTasks" />
  <TaskList :uid="user.uid" :tasks="tasks" @refresh="refreshTasks" />
</template>
