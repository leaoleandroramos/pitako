# ⚽ Pitako — Instruções do Projeto

## 🧠 Objetivo

Desenvolver uma aplicação web chamada **Pitako**, focada em palpites de jogos da Copa do Mundo, com sistema de pontuação, ranking e gamificação.

Este projeto tem como objetivo:

* Consolidar conhecimentos em React (Next.js + Redux)
* Trabalhar com backend em Node.js (Express)
* Aplicar boas práticas de arquitetura
* Demonstrar domínio técnico para entrevistas

---

## 🚀 Stack Tecnológica

### Frontend

* Next.js (App Router)
* React
* Redux Toolkit
* CSS com Flexbox (mobile-first)

### Backend

* Node.js
* Express

### Banco de Dados

* MySQL

### Autenticação

* JWT (JSON Web Token)
* Google OAuth 2.0
* Login com email e senha

---

## 🧱 Arquitetura

### Backend (camadas)

* Controllers → entrada HTTP
* Services → regras de negócio
* Repositories → acesso ao banco
* Middlewares → autenticação, validações

---

### Frontend (organização)

* App Router (Next.js)
* Store global com Redux Toolkit
* Separação por slices:

  * auth
  * matches
  * predictions
  * ranking

---

## 📦 Funcionalidades do MVP

### 🔐 Autenticação

* Login com Google
* Cadastro/login com email e senha
* Proteção de rotas com JWT

---

### 📅 Jogos

* Listagem por data
* Exibição de:

  * Times
  * Horário
  * Status
  * Placar

---

### 🎯 Palpites

* Um palpite por jogo por usuário
* Palpite contém:

  * gols time A
  * gols time B

#### Regras:

* Não pode palpitar após início do jogo
* Não pode editar após início

---

### 🧮 Pontuação

* Vitória correta → +5
* Empate correto → +7
* Placar exato → +10

---

### 🏅 Gamificação

* Sistema de badges:

  * primeiro acerto
  * sequência de acertos
  * placar exato

---

### 🏆 Ranking

* Ranking global por pontuação

---

### 👤 Perfil

* Dados do usuário
* Pontuação total
* Histórico de palpites
* Badges

---

## ⚠️ Regras Críticas

* Validação de palpite no backend
* Um palpite por jogo por usuário
* Pontuação calculada no backend
* Separação clara de responsabilidades

---

## 📐 Modelo de Dados (Resumo)

* users
* matches
* predictions
* scores
* badges
* user_badges

---

## 🎯 Diretrizes de Código

* Código limpo e modular
* Funções pequenas e testáveis
* Evitar lógica no controller
* Services devem conter regras de negócio
* Uso de async/await

---

## 📱 UI/UX

* Mobile-first
* Uso de Flexbox
* Interface simples e objetiva

---

## 🚀 Objetivo Final

Construir um MVP funcional com:

* autenticação
* registro de palpites
* pontuação
* ranking
* gamificação básica

Com foco em qualidade de código e clareza de arquitetura.
