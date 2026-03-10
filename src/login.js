import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

function Login({ onLoginSuccess, onRegisterClick }) {

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {

      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        senha
      );

      const user = userCredential.user;

      console.log("Usuário logado:", user.uid);

      if (onLoginSuccess) {
        onLoginSuccess(user);
      }

    } catch (error) {
      console.log(error);
      setErro("Email ou senha inválidos");
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>

      <form onSubmit={handleLogin}>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          required
        />

        <button type="submit">
          Entrar
        </button>

      </form>

      {erro && <p>{erro}</p>}

      <p>
        Não tem conta?
        <button onClick={onRegisterClick}>
          Cadastrar
        </button>
      </p>

    </div>
  );
}

export default Login;