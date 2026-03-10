import { initializeApp } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "firebase/auth";
import { getFirestore, collection, addDoc, getDocs, getDoc, doc, updateDoc, deleteDoc, query, where, orderBy, setDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAGih_DzbAYXz8VQFMaoRSkBvjIewjJnLA",
  authDomain: "tech-market-a82d7.firebaseapp.com",
  projectId: "tech-market-a82d7",
  storageBucket: "tech-market-a82d7.firebasestorage.app",
  messagingSenderId: "441866348327",
  appId: "1:441866348327:web:c21efdfd6edc7a10afab02"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };

// Auth functions
export const cadastrarUsuario = async (nome, email, senha) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, senha);
    const user = userCredential.user;
    
    // Save additional user data to Firestore
    await addDoc(collection(db, "usuarios"), {
      uid: user.uid,
      nome: nome,
      email: email,
      dataCadastro: new Date().toISOString()
    });
    
    return {
      uid: user.uid,
      nome: nome,
      email: email
    };
  } catch (error) {
    console.error("Erro ao cadastrar usuário:", error);
    throw error;
  }
};

export const realizarLogin = async (email, senha) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, senha);
    const user = userCredential.user;
    
    // Get user data from Firestore
    const usuariosRef = collection(db, "usuarios");
    const q = query(usuariosRef, where("uid", "==", user.uid));
    const querySnapshot = await getDocs(q);
    
    let userData = {
      uid: user.uid,
      email: user.email
    };
    
    if (!querySnapshot.empty) {
      const docData = querySnapshot.docs[0].data();
      userData = {
        ...userData,
        nome: docData.nome,
        id: querySnapshot.docs[0].id
      };
    }
    
    return userData;
  } catch (error) {
    console.error("Erro ao realizar login:", error);
    throw error;
  }
};

export const realizarLogout = async () => {
  try {
    await signOut(auth);
    return true;
  } catch (error) {
    console.error("Erro ao realizar logout:", error);
    throw error;
  }
};

export const realizarLoginAdmin = async (email, senha, pin) => {
  try {
    // Credenciais de admin (em produção, use Firebase Custom Claims)
    const ADMIN_EMAIL = 'vitor@gmail.com';
    const ADMIN_SENHA = '92369373';
    const ADMIN_PIN = '0912';

    const CHEFE_EMAIL = 'chefe@techmarket.com';
    const CHEFE_SENHA = 'chefe123';
    const CHEFE_PIN = '0000';

    // Verificar credenciais
    if (email.toLowerCase() === ADMIN_EMAIL && senha === ADMIN_SENHA && pin === ADMIN_PIN) {
      // Criar ou obter usuário admin no Firestore
      const adminUsuario = {
        uid: 'admin_001',
        nome: 'Administrador',
        email: email.toLowerCase(),
        isAdmin: true,
        isChefe: false,
        dataCadastro: new Date().toISOString()
      };
      
      return adminUsuario;
    } else if (email.toLowerCase() === CHEFE_EMAIL && senha === CHEFE_SENHA && pin === CHEFE_PIN) {
      const adminUsuario = {
        uid: 'chefe_001',
        nome: 'Chefe',
        email: email.toLowerCase(),
        isAdmin: true,
        isChefe: true,
        dataCadastro: new Date().toISOString()
      };
      
      return adminUsuario;
    } else {
      // Verificar cada credencial separadamente para dar mensagem de erro específica
      if (email.toLowerCase() !== ADMIN_EMAIL && email.toLowerCase() !== CHEFE_EMAIL) {
        throw new Error('Email de administrador inválido');
      }
      if (senha !== ADMIN_SENHA && senha !== CHEFE_SENHA) {
        throw new Error('Senha de administrador incorreta');
      }
      if (pin !== ADMIN_PIN && pin !== CHEFE_PIN) {
        throw new Error('PIN de administrador incorreto');
      }
    }
  } catch (error) {
    console.error("Erro ao realizar login de administrador:", error);
    throw error;
  }
};

export const obterUsuarioAtual = () => {
  return new Promise((resolve) => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        // Get user data from Firestore
        const usuariosRef = collection(db, "usuarios");
        const q = query(usuariosRef, where("uid", "==", user.uid));
        const querySnapshot = await getDocs(q);
        
        let userData = {
          uid: user.uid,
          email: user.email
        };
        
        if (!querySnapshot.empty) {
          const docData = querySnapshot.docs[0].data();
          userData = {
            ...userData,
            nome: docData.nome,
            id: querySnapshot.docs[0].id
          };
        }
        
        unsubscribe();
        resolve(userData);
      } else {
        unsubscribe();
        resolve(null);
      }
    });
  });
};

// Product functions
export const salvarProduto = async (produto, usuarioId) => {
  try {
    const docRef = await addDoc(collection(db, "produtos"), {
      ...produto,
      usuarioId: usuarioId,
      dataCadastro: new Date().toISOString()
    });
    return { id: docRef.id, ...produto };
  } catch (error) {
    console.error("Erro ao salvar produto:", error);
    throw error;
  }
};

export const obterProdutos = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, "produtos"));
    const produtos = [];
    querySnapshot.forEach((doc) => {
      produtos.push({ id: doc.id, ...doc.data() });
    });
    return produtos;
  } catch (error) {
    console.error("Erro ao obter produtos:", error);
    return [];
  }
};

export const obterProdutoPorId = async (id) => {
  try {
    const docSnap = await getDoc(doc(db, "produtos", id));
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    }
    return null;
  } catch (error) {
    console.error("Erro ao obter produto:", error);
    return null;
  }
};

export const atualizarProduto = async (id, produtoAtualizado) => {
  try {
    await updateDoc(doc(db, "produtos", id), {
      ...produtoAtualizado,
      dataAtualizacao: new Date().toISOString()
    });
    return true;
  } catch (error) {
    console.error("Erro ao atualizar produto:", error);
    throw error;
  }
};

export const excluirProduto = async (id) => {
  try {
    await deleteDoc(doc(db, "produtos", id));
    return true;
  } catch (error) {
    console.error("Erro ao excluir produto:", error);
    throw error;
  }
};

export const obterProdutosDoUsuario = async (usuarioId) => {
  try {
    const q = query(collection(db, "produtos"), where("usuarioId", "==", usuarioId));
    const querySnapshot = await getDocs(q);
    const produtos = [];
    querySnapshot.forEach((doc) => {
      produtos.push({ id: doc.id, ...doc.data() });
    });
    return produtos;
  } catch (error) {
    console.error("Erro ao obter produtos do usuário:", error);
    return [];
  }
};

// Cart functions
export const salvarCarrinho = async (carrinho, usuarioId) => {
  try {
    // Check if cart exists
    const q = query(collection(db, "carrinhos"), where("usuarioId", "==", usuarioId));
    const querySnapshot = await getDocs(q);
    
    if (!querySnapshot.empty) {
      // Update existing cart
      const cartDoc = querySnapshot.docs[0];
      await updateDoc(doc(db, "carrinhos", cartDoc.id), {
        itens: carrinho,
        dataAtualizacao: new Date().toISOString()
      });
    } else {
      // Create new cart
      await addDoc(collection(db, "carrinhos"), {
        usuarioId: usuarioId,
        itens: carrinho,
        dataCriacao: new Date().toISOString(),
        dataAtualizacao: new Date().toISOString()
      });
    }
    return true;
  } catch (error) {
    console.error("Erro ao salvar carrinho:", error);
    return false;
  }
};

export const obterCarrinho = async (usuarioId) => {
  try {
    const q = query(collection(db, "carrinhos"), where("usuarioId", "==", usuarioId));
    const querySnapshot = await getDocs(q);
    
    if (!querySnapshot.empty) {
      const cartData = querySnapshot.docs[0].data();
      return cartData.itens || [];
    }
    return [];
  } catch (error) {
    console.error("Erro ao obter carrinho:", error);
    return [];
  }
};

// Purchase/Order functions
export const criarPedido = async (pedido, usuarioId) => {
  try {
    const docRef = await addDoc(collection(db, "pedidos"), {
      ...pedido,
      usuarioId: usuarioId,
      status: "pendente",
      dataPedido: new Date().toISOString()
    });
    return { id: docRef.id, ...pedido };
  } catch (error) {
    console.error("Erro ao criar pedido:", error);
    throw error;
  }
};

export const obterPedidos = async (usuarioId) => {
  try {
    const q = query(
      collection(db, "pedidos"), 
      where("usuarioId", "==", usuarioId),
      orderBy("dataPedido", "desc")
    );
    const querySnapshot = await getDocs(q);
    const pedidos = [];
    querySnapshot.forEach((doc) => {
      pedidos.push({ id: doc.id, ...doc.data() });
    });
    return pedidos;
  } catch (error) {
    console.error("Erro ao obter pedidos:", error);
    return [];
  }
};

export const obterTodosPedidos = async () => {
  try {
    const q = query(collection(db, "pedidos"), orderBy("dataPedido", "desc"));
    const querySnapshot = await getDocs(q);
    const pedidos = [];
    querySnapshot.forEach((doc) => {
      pedidos.push({ id: doc.id, ...doc.data() });
    });
    return pedidos;
  } catch (error) {
    console.error("Erro ao obter todos os pedidos:", error);
    return [];
  }
};

export const atualizarStatusPedido = async (id, status) => {
  try {
    await updateDoc(doc(db, "pedidos", id), {
      status: status,
      dataAtualizacao: new Date().toISOString()
    });
    return true;
  } catch (error) {
    console.error("Erro ao atualizar status do pedido:", error);
    throw error;
  }
};

// Constants
export const CATEGORIAS = [
  { value: 'computadores', label: 'Computadores' },
  { value: 'celulares', label: 'Celulares' },
  { value: 'notebooks', label: 'Notebooks' },
  { value: 'pecas', label: 'Peças' }
];

export const CONDICOES = [
  { value: 'novo', label: 'Novo' },
  { value: 'usado', label: 'Usado' }
];

export const CIDADES = [
  'São Paulo',
  'Rio de Janeiro',
  'Belo Horizonte',
  'Brasília',
  'Salvador',
  'Fortaleza',
  'Recife',
  'Curitiba',
  'Porto Alegre',
  'Manaus'
];
// Utils

export const verificarSeTemProdutos = async (usuarioId) => {
  try {

    const q = query(
      collection(db, "produtos"),
      where("usuarioId", "==", usuarioId)
    );

    const querySnapshot = await getDocs(q);

    return !querySnapshot.empty;

  } catch (error) {

    console.error("Erro ao verificar produtos:", error);
    return false;

  }
};


export const filtrarProdutos = (produtos, filtros) => {

  return produtos.filter(produto => {

    const busca = filtros.busca?.toLowerCase() || "";

    return (

      (!busca || produto.nome?.toLowerCase().includes(busca)) &&

      (!filtros.categoria || produto.categoria === filtros.categoria) &&

      (!filtros.cidade || produto.cidade === filtros.cidade) &&

      (!filtros.condicao || produto.condicao === filtros.condicao)

    );

  });

};