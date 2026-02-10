<script setup>
import { ref } from "vue";
import { addTask } from "../services/tasks";

const props = defineProps({
  uid: { type: String, required: true },
});

const name = ref("");
const isSaving = ref(false);
const emit = defineEmits(["refresh"]);

async function submit() {
  const trimmed = name.value.trim();
  if (!trimmed) return;

  isSaving.value = true;
  try {
    await addTask(props.uid, trimmed);
    name.value = "";
    emit("refresh");
  } finally {
    isSaving.value = false;
  }
}
</script>

<template>
  <div class="topForm">
    <input
      v-model="name"
      class="taskInput"
      type="text"
      placeholder="Add a task..."
      @keyup.enter="submit"
      :disabled="isSaving"
    />

    <button
      class="taskBtn"
      @click="submit"
      :disabled="isSaving || !name.trim()"
    >
      {{ isSaving ? "Adding..." : "Add" }}
    </button>
  </div>
</template>

<style scoped>
.topForm {
  display: flex;
  gap: 10px;
  justify-content: center; /* top middle */
  align-items: center;
  margin: 20px 0;
}

.taskInput {
  width: min(520px, 70vw);
  padding: 12px 14px;
  border: 1px solid #ddd;
  border-radius: 10px;
  font-size: 16px;
  outline: none;
}

.taskBtn {
  padding: 12px 16px;
  border-radius: 10px;
  border: none;
  cursor: pointer;
  font-weight: 600;
}

.taskBtn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
