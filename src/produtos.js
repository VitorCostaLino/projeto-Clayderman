import { db } from "./firebase";
import { collection, addDoc, getDocs } from "firebase/firestore";

export async function criarProduto(nome, preco, estoque){
  await addDoc(collection(db,"produtos"),{
    nome:nome,
    preco:preco,
    estoque:estoque
  });
}

export async function listarProdutos(){
  const querySnapshot = await getDocs(collection(db,"produtos"));
  querySnapshot.forEach((doc)=>{
    console.log(doc.id, doc.data());
  });
}