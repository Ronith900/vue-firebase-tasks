<script setup>
import { computed, ref } from "vue";
import { toggleTask, handleTaskDelete } from "../services/tasks";

const props = defineProps({
  uid: { type: String, required: true },
  tasks: { type: Array, default: () => [] }, // [{id, name, done, createdAt}]
});

const emit = defineEmits(["refresh"]); // ✅
function toJSDate(ts) {
  // Firestore Timestamp has .toDate()
  if (!ts) return null;
  if (typeof ts.toDate === "function") return ts.toDate();
  // fallback if it's already a Date or string
  if (ts instanceof Date) return ts;
  return null;
}

const showPendingByDate = ref({}); // e.g. { "2026-02-10": true }

function dateKey(d) {
  // Group by local date YYYY-MM-DD
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function prettyDate(key) {
  const [y, m, d] = key.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

const grouped = computed(() => {
  const map = new Map();

  for (const t of props.tasks) {
    const d = toJSDate(t.createdAt) ?? new Date(); // if missing, treat as today
    const key = dateKey(d);

    if (!map.has(key)) map.set(key, []);
    map.get(key).push(t);
  }

  // Sort dates DESC (latest first)
  const keys = Array.from(map.keys()).sort((a, b) => (a < b ? 1 : -1));

  return keys.map((k) => ({
    key: k,
    label: prettyDate(k),
    items: map.get(k),
    showPending: !!showPendingByDate.value[k],
  }));
});

console.log(grouped);

async function onToggle(task) {
  await toggleTask(props.uid, task.id, !task.done);
  emit("refresh");
}

async function onDelete(taskID) {
  console.log("On delete of task id" + taskID);
  await handleTaskDelete(props.uid, taskID);
  emit("refresh");
}

function statusCount(taskStatus, group) {
  return group.items.filter((task) => task.done === taskStatus).length;
}

function toggleGrpStatus(groupKey) {
  showPendingByDate.value[groupKey] = !showPendingByDate.value[groupKey];
}
</script>

<template>
  <div class="listWrap">
    <div v-if="tasks.length === 0" class="empty">
      No tasks yet. Add one above 👆
    </div>

    <div v-for="group in grouped" :key="group.key" class="dateGroup">
      <div class="dateHeader">{{ group.label }}</div>
      <div class="statsBar">
        <div class="statsLeft">
          <div class="stat stat-total">
            <span class="statLabel">Total</span
            ><span class="statVal">{{ group.items.length }}</span>
          </div>
          <div class="stat stat-completed">
            <span class="statLabel">Completed</span
            ><span class="statVal">{{ statusCount(true, group) }}</span>
          </div>
          <div class="stat stat-pending">
            <span class="statLabel">Pending</span
            ><span class="statVal">{{ statusCount(false, group) }}</span>
          </div>
        </div>

        <button class="toggleBtn" @click="toggleGrpStatus(group.key)">
          {{ group.showPending ? "Show all" : "Show pending" }}
        </button>
      </div>

      <div
        v-for="t in group.showPending
          ? group.items.filter((x) => !x.done)
          : group.items"
        :key="t.id"
        class="taskRow"
      >
        <label class="taskLeft">
          <input type="checkbox" :checked="t.done" @change="onToggle(t)" />
          <span :class="{ done: t.done }">{{ t.name }}</span>
          <button class="deleteBtn" @click="onDelete(t.id)" title="Delete task">
            ✕
          </button>
        </label>
      </div>
    </div>
  </div>
</template>
