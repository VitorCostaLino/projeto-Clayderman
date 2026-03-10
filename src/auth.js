import { auth } from "./firebase";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";

export function cadastrar(email, senha){
  return createUserWithEmailAndPassword(auth, email, senha);
}

export function login(email, senha){
  return signInWithEmailAndPassword(auth, email, senha);
}