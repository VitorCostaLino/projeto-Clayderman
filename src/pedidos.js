import { db } from "./firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export async function criarPedido(userId, produtos, valor){
  await addDoc(collection(db,"pedidos"),{
    userId:userId,
    produtos:produtos,
    valorTotal:valor,
    dataCompra:serverTimestamp()
  });
}