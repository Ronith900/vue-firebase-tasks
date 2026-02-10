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

<style scoped>
.deleteBtn {
  margin-left: auto; /* push to far right */
  border: none;
  background: transparent;
  color: #9ca3af; /* grey */
  font-size: 14px;
  cursor: pointer;
  padding: 4px 6px;
  border-radius: 6px;
}

.deleteBtn:hover {
  color: #dc2626; /* red on hover */
  background: #fee2e2; /* light red bg */
}

.listWrap {
  width: min(700px, 92vw);
  margin: 0 auto;
  padding-bottom: 30px;
}

.empty {
  text-align: center;
  opacity: 0.75;
  margin-top: 20px;
}

.dateGroup {
  margin-top: 18px;
  border: 1px solid #eee;
  border-radius: 16px;
  padding: 14px;
  background: white;
  box-shadow: 0 1px 8px rgba(0, 0, 0, 0.04);
}

.dateHeader {
  font-weight: 800;
  margin-bottom: 10px;
  font-size: 16px;
}

.taskRow {
  padding: 8px 6px;
  border-top: 1px solid #f2f2f2;
}
.taskRow:first-of-type {
  border-top: none;
}

.taskLeft {
  display: flex;
  gap: 10px;
  align-items: center;
}

.done {
  text-decoration: line-through;
  opacity: 0.6;
}

.statsBar {
  display: flex;
  align-items: center;
  justify-content: space-between; /* pushes button to far right */
  gap: 12px;
  margin-bottom: 10px;
  padding: 10px 12px;
  border: 1px solid #f1f1f1;
  border-radius: 12px;
  background: #fafafa;
}

.statsLeft {
  display: flex;
  align-items: center;
  gap: 14px; /* spacing between Total/Completed/Pending blocks */
  flex-wrap: wrap; /* if screen is small, it wraps nicely */
}

/* Base stat box (you already have this) */
.stat {
  display: flex;
  align-items: baseline;
  gap: 8px;
  padding: 6px 12px;
  border-radius: 10px;
  font-weight: 600;
  border: 1px solid transparent;
}

/* TOTAL */
.stat-total {
  background: #f5f7fa;
  color: #374151; /* slate */
  border-color: #e5e7eb;
}

/* COMPLETED */
.stat-completed {
  background: #ecfdf5; /* light green */
  color: #065f46; /* dark green */
  border-color: #a7f3d0;
}

/* PENDING */
.stat-pending {
  background: #fff7ed; /* light orange */
  color: #9a3412; /* dark orange */
  border-color: #fed7aa;
}

.statLabel {
  font-size: 12px;
  opacity: 0.65;
  font-weight: 600;
  letter-spacing: 0.2px;
}

.statVal {
  font-size: 14px;
  font-weight: 800;
}

.toggleBtn {
  padding: 8px 12px;
  border-radius: 10px;
  border: 1px solid #ddd;
  background: white;
  cursor: pointer;
  font-weight: 700;
  white-space: nowrap; /* prevents button text wrapping */
}

.toggleBtn:hover {
  border-color: #cfcfcf;
}
</style>
