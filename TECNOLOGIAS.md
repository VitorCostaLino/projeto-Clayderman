# 📋 DOCUMENTAÇÃO DE TECNOLOGIAS DO PROJETO
## TechMarket - Marketplace de Eletrônicos

---

## 🎯 VISÃO GERAL DO PROJETO

Este documento detalha **TODAS** as linguagens, frameworks, bibliotecas e tecnologias utilizadas no desenvolvimento do sistema Marketplace de Eletrônicos, desenvolvido como Trabalho de Conclusão de Curso (TCC) para a disciplina de Desenvolvimento de Sistemas.

---

## 🖥️ FRONTEND (Interface do Usuário)

### **1. LINGUAGENS DE PROGRAMAÇÃO**

#### **JavaScript (ES6+)**
- **Descrição**: Linguagem de programação principal do frontend
- **Versão**: ECMAScript 6 e superior (ES6+)
- **Uso no Projeto**: 
  - Toda a lógica de negócio do frontend
  - Manipulação de estados e eventos
  - Gerenciamento de dados no LocalStorage
  - Validações de formulários
  - Interações com o usuário
- **Arquivos**: Todos os arquivos `.js` dentro de `/src`
  - `App.js` - Componente principal
  - `index.js` - Ponto de entrada da aplicação
  - Todos os componentes em `/src/components/*.js`
  - Todas as páginas em `/src/pages/*.js`
  - Serviços em `/src/services/*.js`

#### **HTML5**
- **Descrição**: Linguagem de marcação para estruturação do conteúdo
- **Versão**: HTML5
- **Uso no Projeto**:
  - Estrutura base da aplicação Single Page Application (SPA)
  - Definição do elemento root onde o React renderiza
  - Meta tags para SEO e responsividade
- **Arquivos**: 
  - `/public/index.html` - Template HTML principal
  - JSX (JavaScript XML) nos componentes React que é transpilado para HTML

#### **CSS3**
- **Descrição**: Linguagem de estilização para design e layout
- **Versão**: CSS3
- **Uso no Projeto**:
  - Estilização completa da interface
  - Layout responsivo com Flexbox e Grid
  - Animações e transições
  - Design moderno e intuitivo
  - Temas de cores personalizados
- **Arquivos**: Todos os arquivos `.css` no projeto
  - `App.css` - Estilos globais da aplicação
  - `index.css` - Estilos base e reset CSS
  - `/src/components/*.css` - Estilos dos componentes
  - `/src/pages/*.css` - Estilos das páginas

---

### **2. BIBLIOTECAS E FRAMEWORKS**

#### **React.js**
- **Versão**: 18.2.0
- **Descrição**: Biblioteca JavaScript para construção de interfaces de usuário
- **Desenvolvido por**: Meta (Facebook)
- **Tipo**: Biblioteca de UI baseada em componentes
- **Uso no Projeto**:
  - Criação de componentes reutilizáveis
  - Gerenciamento de estado com Hooks (useState, useEffect)
  - Renderização eficiente com Virtual DOM
  - Componentização da interface
- **Principais Recursos Utilizados**:
  - **Hooks**:
    - `useState` - Gerenciamento de estado local
    - `useEffect` - Efeitos colaterais e ciclo de vida
  - **JSX** - Sintaxe de marcação JavaScript
  - **Props** - Passagem de dados entre componentes
  - **Eventos** - Manipulação de interações do usuário

#### **React-DOM**
- **Versão**: 18.2.0
- **Descrição**: Pacote que fornece métodos específicos do DOM para React
- **Uso no Projeto**:
  - Renderização de componentes React no DOM
  - Criação da raiz da aplicação com `createRoot`
  - Ponte entre React e o navegador

#### **React Scripts**
- **Versão**: 5.0.1
- **Descrição**: Scripts e configurações do Create React App
- **Uso no Projeto**:
  - Configuração de build e desenvolvimento
  - Webpack configurado
  - Babel para transpilação
  - ESLint para linting
  - Servidor de desenvolvimento com hot reload

---

### **3. FERRAMENTAS DE DESENVOLVIMENTO**

#### **Create React App (CRA)**
- **Descrição**: Ferramenta oficial para criar aplicações React
- **Uso no Projeto**:
  - Estrutura inicial do projeto
  - Configuração de build otimizada
  - Ambiente de desenvolvimento configurado

#### **Node.js & NPM**
- **Descrição**: Ambiente de execução JavaScript e gerenciador de pacotes
- **Uso no Projeto**:
  - Gerenciamento de dependências
  - Scripts de build e desenvolvimento
  - Instalação de bibliotecas

#### **Webpack**
- **Descrição**: Module bundler (empacotador de módulos)
- **Uso no Projeto** (via React Scripts):
  - Empacotamento de arquivos JavaScript
  - Processamento de CSS
  - Otimização de assets
  - Code splitting

#### **Babel**
- **Descrição**: Transpilador JavaScript
- **Uso no Projeto** (via React Scripts):
  - Conversão de JSX para JavaScript
  - Transpilação de ES6+ para ES5
  - Compatibilidade com navegadores antigos

---

### **4. ARMAZENAMENTO DE DADOS**

#### **LocalStorage API**
- **Descrição**: API nativa do navegador para armazenamento local
- **Tipo**: Web Storage API
- **Uso no Projeto**:
  - Persistência de dados de usuários
  - Armazenamento de produtos cadastrados
  - Gerenciamento de sessão de usuário
  - Simulação de banco de dados no frontend
- **Arquivo Principal**: `/src/services/localStorage.js`
- **Dados Armazenados**:
  - `techmarket_produtos` - Lista de produtos
  - `techmarket_usuarios` - Cadastro de usuários
  - `techmarket_usuario_atual` - Sessão do usuário logado

---

### **5. ARQUITETURA E PADRÕES**

#### **Single Page Application (SPA)**
- **Descrição**: Arquitetura de aplicação web de página única
- **Características**:
  - Navegação sem recarregar a página
  - Experiência fluida do usuário
  - Renderização dinâmica de conteúdo

#### **Component-Based Architecture**
- **Descrição**: Arquitetura baseada em componentes
- **Estrutura**:
  - **Componentes** (`/src/components/`):
    - `Navbar.js` - Barra de navegação
    - `ProductCard.js` - Card de produto
    - `ProductForm.js` - Formulário de produto
    - `ProductDetail.js` - Detalhes do produto
    - `Filters.js` - Filtros de busca
    - `PaymentScreen.js` - Tela de pagamento
    - `PaymentConfirmation.js` - Confirmação de pagamento
  - **Páginas** (`/src/pages/`):
    - `Home.js` - Página principal
    - `Login.js` - Página de login
    - `Register.js` - Página de cadastro
  - **Serviços** (`/src/services/`):
    - `localStorage.js` - Gerenciamento de dados

---

## 🔧 BACKEND (Servidor e Banco de Dados)

### **⚠️ IMPORTANTE: BACKEND NÃO IMPLEMENTADO**

**Observação**: Este projeto foi desenvolvido como uma aplicação **FRONTEND-ONLY** (somente frontend), utilizando o **LocalStorage do navegador** para simular funcionalidades de backend e banco de dados.

### **Arquivos de Backend Planejados (Não Implementados)**

Os seguintes arquivos aparecem nas abas abertas do VSCode, mas **NÃO EXISTEM** no sistema de arquivos:
- ❌ `backend/package.json` - Não existe
- ❌ `backend/config/database.js` - Não existe
- ❌ `backend/.env.example` - Não existe
- ❌ `backend/test-connection.js` - Não existe
- ❌ `database/ecommerce.sql` - Não existe
- ❌ `database/README.md` - Não existe

### **Tecnologias Backend Planejadas (Para Implementação Futura)**

Caso o backend seja implementado no futuro, as tecnologias sugeridas seriam:

#### **1. LINGUAGENS**
- **Node.js** - Ambiente de execução JavaScript no servidor
- **JavaScript/TypeScript** - Linguagem de programação do backend
- **SQL** - Linguagem de consulta para banco de dados

#### **2. FRAMEWORKS E BIBLIOTECAS**
- **Express.js** - Framework web para Node.js
- **Sequelize** ou **Prisma** - ORM para banco de dados
- **JWT (jsonwebtoken)** - Autenticação com tokens
- **bcrypt** - Criptografia de senhas
- **dotenv** - Gerenciamento de variáveis de ambiente
- **cors** - Controle de acesso entre origens

#### **3. BANCO DE DADOS**
- **MySQL** ou **PostgreSQL** - Banco de dados relacional
- **Estrutura Planejada**:
  - Tabela `usuarios` - Dados dos usuários
  - Tabela `produtos` - Catálogo de produtos
  - Tabela `vendas` - Registro de transações
  - Tabela `avaliacoes` - Avaliações de produtos

---

## 📦 DEPENDÊNCIAS DO PROJETO

### **Dependências de Produção** (package.json)
```json
{
  "react": "^18.2.0",           // Biblioteca React
  "react-dom": "^18.2.0",       // React DOM
  "react-scripts": "5.0.1"      // Scripts do CRA
}
```

### **Dependências de Desenvolvimento** (Implícitas via React Scripts)
- **webpack** - Module bundler
- **babel** - Transpilador JavaScript
- **eslint** - Linter de código
- **jest** - Framework de testes
- **postcss** - Processador de CSS

---

## 🌐 APIS E RECURSOS EXTERNOS

### **Unsplash API**
- **Descrição**: Serviço de imagens gratuitas
- **Uso no Projeto**: 
  - Imagens de produtos (URLs de exemplo)
  - Arquivo: `/src/services/localStorage.js`
- **Exemplo de URL**: 
  ```
  https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=300&fit=crop
  ```

---

## 🎨 RECURSOS DE INTERFACE

### **Design e UX**
- **Flexbox** - Layout flexível
- **CSS Grid** - Layout em grade
- **Media Queries** - Responsividade
- **Transitions** - Animações suaves
- **Box Shadow** - Efeitos de profundidade
- **Gradients** - Gradientes de cores

### **Fontes**
- **Fontes do Sistema** - Sans-serif padrão

---

## 📱 COMPATIBILIDADE

### **Navegadores Suportados**

#### **Produção**:
- Navegadores com mais de 0.2% de uso
- Navegadores ativos (not dead)
- Exclui Opera Mini

#### **Desenvolvimento**:
- Última versão do Chrome
- Última versão do Firefox
- Última versão do Safari

---

## 🔐 FUNCIONALIDADES IMPLEMENTADAS

### **Autenticação e Autorização**
- Sistema de login e cadastro
- Gerenciamento de sessão com LocalStorage
- Validação de credenciais
- Logout de usuário

### **Gerenciamento de Produtos**
- Cadastro de produtos
- Listagem de produtos
- Filtros e busca
- Detalhes do produto
- Categorização (Computadores, Celulares, Notebooks, Peças)
- Condição (Novo, Usado)

### **Sistema de Pagamento**
- Tela de checkout
- Formulário de pagamento
- Confirmação de compra
- Validação de dados de pagamento

### **Interface do Usuário**
- Design responsivo
- Navegação intuitiva
- Feedback visual
- Validação de formulários
- Mensagens de erro e sucesso

---

## 📊 ESTRUTURA DE DADOS

### **Modelo de Usuário**
```javascript
{
  id: String,              // ID único do usuário
  nome: String,            // Nome completo
  email: String,           // Email (único)
  senha: String,           // Senha (armazenada em texto - não recomendado em produção)
  telefone: String,        // Telefone de contato
  cidade: String,          // Cidade do usuário
  dataCadastro: String     // Data de cadastro
}
```

### **Modelo de Produto**
```javascript
{
  id: String,              // ID único do produto
  nome: String,            // Nome do produto
  descricao: String,       // Descrição detalhada
  preco: Number,           // Preço em reais
  categoria: String,       // Categoria (computadores, celulares, etc)
  condicao: String,        // Condição (novo, usado)
  cidade: String,          // Cidade do vendedor
  vendedorId: String,      // ID do vendedor
  vendedorNome: String,    // Nome do vendedor
  vendedorTelefone: String,// Telefone do vendedor
  imagem: String,          // URL da imagem
  dataCadastro: String     // Data de cadastro
}
```

---

## 🚀 SCRIPTS DISPONÍVEIS

### **npm start**
- Inicia o servidor de desenvolvimento
- Abre automaticamente no navegador
- Hot reload ativado
- Porta padrão: 3000

### **npm run build**
- Cria build de produção otimizado
- Minifica código
- Otimiza assets
- Gera pasta `/build`

### **npm test**
- Executa testes unitários
- Modo watch ativado

### **npm run eject**
- Ejeta configurações do CRA
- **Irreversível**
- Expõe configurações do Webpack e Babel

---

## 📝 OBSERVAÇÕES IMPORTANTES

### **1. Segurança**
⚠️ **ATENÇÃO**: Este projeto armazena senhas em **texto plano** no LocalStorage, o que **NÃO É SEGURO** para produção. Em um ambiente real, deve-se:
- Usar HTTPS
- Criptografar senhas com bcrypt
- Implementar autenticação JWT
- Usar backend seguro

### **2. Persistência de Dados**
⚠️ **LIMITAÇÃO**: O LocalStorage pode ser limpo pelo usuário ou navegador, resultando em perda de dados. Para produção, implementar:
- Banco de dados real (MySQL, PostgreSQL)
- API REST ou GraphQL
- Backup de dados

### **3. Escalabilidade**
⚠️ **LIMITAÇÃO**: LocalStorage tem limite de ~5-10MB. Para aplicações maiores:
- Implementar backend com banco de dados
- Usar IndexedDB para armazenamento maior
- Implementar paginação

---

## 🎓 CONTEXTO ACADÊMICO

**Projeto**: Marketplace de Eletrônicos  
**Tipo**: Trabalho de Conclusão de Curso (TCC)  
**Disciplina**: Desenvolvimento de Sistemas  
**Objetivo**: Demonstrar conhecimentos em desenvolvimento web frontend com React.js  
**Abordagem**: Aplicação SPA (Single Page Application) com simulação de backend via LocalStorage  

---

## 📚 RESUMO TÉCNICO

### **Stack Tecnológico Completo**

#### **Frontend (Implementado)**
- ✅ **Linguagens**: JavaScript ES6+, HTML5, CSS3
- ✅ **Framework**: React.js 18.2.0
- ✅ **Bibliotecas**: React-DOM, React Scripts
- ✅ **Ferramentas**: Create React App, Webpack, Babel
- ✅ **Armazenamento**: LocalStorage API
- ✅ **Arquitetura**: SPA, Component-Based

#### **Backend (Não Implementado)**
- ❌ **Servidor**: Nenhum (planejado: Node.js + Express)
- ❌ **Banco de Dados**: Nenhum (planejado: MySQL/PostgreSQL)
- ❌ **API**: Nenhuma (planejado: REST API)
- ❌ **Autenticação**: LocalStorage (planejado: JWT)

---

## 🔄 FLUXO DE DADOS

```
Usuário → Interface React → Componentes → LocalStorage → Navegador
   ↑                                                          ↓
   └──────────────── Feedback Visual ←──────────────────────┘
```

---

## ✅ CONCLUSÃO

Este projeto é uma **aplicação frontend completa** desenvolvida com **React.js**, utilizando **JavaScript, HTML5 e CSS3** como linguagens principais. O backend é **simulado através do LocalStorage** do navegador, tornando-o uma solução ideal para fins educacionais e demonstração de conceitos de desenvolvimento web frontend.

**Linguagens Utilizadas**:
- **Frontend**: JavaScript (ES6+), HTML5, CSS3
- **Backend**: Nenhuma (não implementado)

**Framework Principal**: React.js 18.2.0

---

**Documento criado em**: 06/03/2026  
**Última atualização**: 06/03/2026  
**Versão**: 1.0.0
