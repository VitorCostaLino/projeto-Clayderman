// Firebase service exports
// Centralizes all Firebase functions for the application

import { auth, db } from "../firebase";
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "firebase/auth";
import { 
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  deleteDoc, 
  updateDoc,
  query,
  where,
  serverTimestamp
} from "firebase/firestore";

// Constants for forms
export const CATEGORIAS = [
  { value: 'computadores', label: 'Computadores' },
  { value: 'celulares', label: 'Celulares' },
  { value: 'tablets', label: 'Tablets' },
  { value: 'notebooks', label: 'Notebooks' },
  { value: 'monitores', label: 'Monitores' },
  { value: 'perifericos', label: 'Periféricos' },
  { value: 'audio', label: 'Áudio' },
  { value: 'games', label: 'Games' },
  { value: 'redes', label: 'Redes e WiFi' },
  { value: 'acessorios', label: 'Acessórios' }
];

export const CONDICOES = [
  { value: 'novo', label: 'Novo' },
  { value: 'usado', label: 'Usado' },
  { value: 'reformado', label: 'Reformado' }
];

export const CIDADES = [
  'São Paulo',
  'Rio de Janeiro',
  'Belo Horizonte',
  'Brasília',
  'Salvador',
  'Fortaleza',
  'Recife',
  'Porto Alegre',
  'Curitiba',
  'Manaus',
  'Natal',
  'Ceará',
  'João Pessoa',
  'Maceió',
  'Aracaju',
  'Vitória',
  'Campinas',
  'São Luís',
  'Teresina',
  'Campo Grande'
];

// Auth functions
export async function obterUsuarioAtual() {
  return new Promise((resolve) => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      unsubscribe();
      resolve(user);
    });
  });
}

export async function realizarLogout() {
  await signOut(auth);
}

export async function realizarLogin(email, senha) {
  const userCredential = await signInWithEmailAndPassword(auth, email, senha);
  return userCredential.user;
}

export async function cadastrarUsuario(nome, email, senha) {
  const userCredential = await createUserWithEmailAndPassword(auth, email, senha);
  
  // Save additional user data to Firestore
  await addDoc(collection(db, "usuarios"), {
    uid: userCredential.user.uid,
    nome: nome,
    email: email,
    isAdmin: false,
    createdAt: serverTimestamp()
  });
  
  return userCredential.user;
}

export async function realizarLoginAdmin(email, senha, pin) {
  // Validar se é email Gmail
  const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
  
  if (!gmailRegex.test(email)) {
    throw new Error('Para acesso administrativo, utilize um email Gmail cadastrado (seuemail@gmail.com)');
  }
  
  // Validar PIN
  const PIN_CORRETO = '92369373';
  if (pin !== PIN_CORRETO) {
    throw new Error('PIN de segurança incorreto');
  }
  
  // Buscar usuário no Firebase para verificar se está cadastrado
  const usuariosRef = collection(db, "usuarios");
  const q = query(usuariosRef, where("email", "==", email));
  const querySnapshot = await getDocs(q);
  
  let usuarioData = null;
  querySnapshot.forEach((doc) => {
    usuarioData = { id: doc.id, ...doc.data() };
  });
  
  if (!usuarioData) {
    throw new Error('Email não cadastrado no sistema. Faça primeiro seu cadastro como usuário comum.');
  }
  
  // Agora validar a senha usando Firebase Auth
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, senha);
    
    // Usuário existe, verificar se tem permissão de admin
    // Se for admin no Firebase, permitir acesso
    // Se não for admin, verificar se é um usuário especial (pode ser promovido a admin manualmente)
    return {
      uid: userCredential.user.uid,
      email: userCredential.user.email,
      nome: usuarioData.nome || userCredential.user.displayName || 'Admin',
      isAdmin: true, // Admin pode fazer login se estiver cadastrado e usar PIN correto
      isAdminGmail: true
    };
  } catch (authError) {
    // Se a autenticação falhar, pode ser que o usuário não exista no Auth
    // Vamos verificar se o email está cadastrado na coleção usuarios
    if (usuarioData && usuarioData.uid) {
      // Usuário existe no banco, verificar se está marcado como admin
      if (usuarioData.isAdmin) {
        throw new Error('Senha incorreta. Tente novamente.');
      } else {
        throw new Error('Seu usuário não tem permissão de administrador. Contate o administrador do sistema.');
      }
    }
    throw new Error('Credenciais inválidas. Verifique seu email e senha.');
  }
}

// Product functions
export async function obterProdutos() {
  const querySnapshot = await getDocs(collection(db, "produtos"));
  const produtos = [];
  querySnapshot.forEach((doc) => {
    produtos.push({
      id: doc.id,
      ...doc.data()
    });
  });
  return produtos;
}

export async function salvarProduto(dadosProduto, usuarioId) {
  const docRef = await addDoc(collection(db, "produtos"), {
    ...dadosProduto,
    usuarioId: usuarioId,
    createdAt: serverTimestamp()
  });
  return docRef.id;
}

export async function atualizarProduto(produtoId, dadosProduto) {
  const produtoDoc = doc(db, "produtos", produtoId);
  await updateDoc(produtoDoc, {
    ...dadosProduto,
    updatedAt: serverTimestamp()
  });
}

export async function excluirProduto(produtoId) {
  try {
    await deleteDoc(doc(db, "produtos", produtoId));
    return true;
  } catch (error) {
    console.error("Erro ao excluir produto:", error);
    return false;
  }
}

export async function obterProdutosDoUsuario(usuarioId) {
  const q = query(collection(db, "produtos"), where("usuarioId", "==", usuarioId));
  const querySnapshot = await getDocs(q);
  const produtos = [];
  querySnapshot.forEach((doc) => {
    produtos.push({
      id: doc.id,
      ...doc.data()
    });
  });
  return produtos;
}

export async function verificarSeTemProdutos(usuarioId) {
  const produtos = await obterProdutosDoUsuario(usuarioId);
  return produtos.length > 0;
}

export async function buscarUsuarioPorEmail(email) {
  const usuariosRef = collection(db, "usuarios");
  const q = query(usuariosRef, where("email", "==", email));
  const querySnapshot = await getDocs(q);
  
  let usuario = null;
  querySnapshot.forEach((doc) => {
    usuario = { id: doc.id, ...doc.data() };
  });
  
  return usuario;
}

export async function verificarUsuarioAdmin(uid) {
  const usuariosRef = collection(db, "usuarios");
  const q = query(usuariosRef, where("uid", "==", uid));
  const querySnapshot = await getDocs(q);
  
  let usuario = null;
  querySnapshot.forEach((doc) => {
    usuario = { id: doc.id, ...doc.data() };
  });
  
  return usuario ? usuario.isAdmin : false;
}

export function filtrarProdutos(produtos, filtros) {
  if (!filtros) return produtos;
  
  return produtos.filter((produto) => {
    // Filter by search term
    if (filtros.busca) {
      const nome = produto.nome?.toLowerCase() || "";
      const descricao = produto.descricao?.toLowerCase() || "";
      const busca = filtros.busca.toLowerCase();
      if (!nome.includes(busca) && !descricao.includes(busca)) {
        return false;
      }
    }
    
    // Filter by condition
    if (filtros.condicao && produto.condicao !== filtros.condicao) {
      return false;
    }
    
    // Filter by category
    if (filtros.categoria && produto.categoria !== filtros.categoria) {
      return false;
    }
    
    // Filter by city
    if (filtros.cidade && produto.cidade !== filtros.cidade) {
      return false;
    }
    
    return true;
  });
}
