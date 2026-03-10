import { cadastrar, login } from "./auth";
import { criarProduto } from "./produtos";
import { criarPedido } from "./pedidos";

cadastrar("teste@email.com","123456");

login("teste@email.com","123456");