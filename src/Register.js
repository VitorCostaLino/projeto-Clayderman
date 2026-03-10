import React, { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

function Register({ onRegisterSuccess, onLoginClick }) {

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    try {

      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        senha
      );

      const user = userCredential.user;

      console.log("Usuário criado:", user.uid);

      if (onRegisterSuccess) {
        onRegisterSuccess(user);
      }

    } catch (error) {
      console.log(error);
      setErro("Erro ao criar conta");
    }
  };

  return (
    <div className="register-container">
      <h2>Criar Conta</h2>

      <form onSubmit={handleRegister}>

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
          Cadastrar
        </button>

      </form>

      {erro && <p>{erro}</p>}

      <p>
        Já tem conta?
        <button onClick={onLoginClick}>
          Fazer Login
        </button>
      </p>

    </div>
  );
}

export default Register;