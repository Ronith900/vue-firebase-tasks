import { signInWithPopup, signOut } from "firebase/auth";
import { auth, provider } from "./index";

export function login() {
  return signInWithPopup(auth, provider);
}

export function logout() {
  return signOut(auth);
}
