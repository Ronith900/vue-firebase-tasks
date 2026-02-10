import {
  collection,
  addDoc,
  query,
  orderBy,
  getDocs,
  doc,
  updateDoc,
  serverTimestamp,
  deleteDoc,
} from "firebase/firestore";
import { db } from "../firebase";

export function tasksRef(uid) {
  return collection(db, "users", uid, "tasks");
}

export function addTask(uid, name) {
  return addDoc(tasksRef(uid), {
    name,
    done: false,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

export async function fetchTasks(uid) {
  const q = query(tasksRef(uid), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);

  return snap.docs.map((d) => ({
    id: d.id,
    ...d.data(),
  }));
}

export function toggleTask(uid, taskId, done) {
  return updateDoc(doc(db, "users", uid, "tasks", taskId), {
    done,
    updatedAt: serverTimestamp(),
  });
}

export function handleTaskDelete(uid, taskId) {
  return deleteDoc(doc(db, "users", uid, "tasks", taskId));
}
