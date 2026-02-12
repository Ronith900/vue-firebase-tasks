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
