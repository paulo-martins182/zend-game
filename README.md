# DS Forge AI ⚔️

**Domine novas habilidades com uma experiência de aprendizado adaptativa, gamificada e guiada por IA.**

DS Forge AI é uma plataforma de aprendizado gamificada que utiliza Inteligência Artificial para criar trilhas de conhecimento personalizadas, desafios diários e uma progressão épica.

<div align="center">
  <img src="assets/images/screenshot-welcome.png" width="300" alt="Welcome Screen" />
  <img src="assets/images/screenshot-camp.png" width="300" alt="Camp Screen" />
</div>

## ✨ Funcionalidades

- **Forja de Trilhas (IA)**: Gere cursos completos sobre qualquer tema apenas descrevendo seu objetivo.
- **Daily Bounties**: Desafios diários que se adaptam ao seu progresso real.
- **Sistema de Progressão**: Evolua de um Recruta da Forja até se tornar um Mestre, ganhando XP e Cristais.
- **Interface Cyber-Gamified**: Uma experiência visual imersiva e responsiva.

## 🚀 Como Iniciar

1. **Instale as dependências**:
   ```bash
   npm install
   ```

2. **Configure o ambiente**:
   Crie um arquivo `.env` com suas chaves do Clerk e OpenAI:
   ```env
   EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=your_key
   OPENAI_API_KEY=your_key
   ```

3. **Inicie o App**:
   ```bash
   npx expo start
   ```

## 🛠️ Tech Stack

- **Framework**: [Expo](https://expo.dev/) (React Native)
- **Roteamento**: [Expo Router](https://docs.expo.dev/router/introduction/)
- **Autenticação**: [Clerk](https://clerk.com/)
- **Banco de Dados**: [Drizzle ORM](https://orm.drizzle.team/) + Neon (PostgreSQL)
- **Animações**: [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/)
- **IA**: OpenAI API

---

Feito com ❤️ pela equipe da **DS Forge**.
