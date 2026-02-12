# Connect - Plataforma de Projetos Sociais

<div align="center">
  <img src="./src/assets/logo.png" alt="Connect Logo" width="100"/>
  
  <p>Conectando pessoas, voluntários e empresas a ações que geram impacto real nas comunidades.</p>
</div>

## 📋 Sobre o Projeto

A **Connect** é uma plataforma web desenvolvida com o objetivo de conectar pessoas, voluntários e empresas a projetos sociais que transformam vidas. A aplicação apresenta diferentes iniciativas sociais, páginas institucionais e perfis, permitindo que os usuários naveguem de forma fluida e organizada.

## ✨ Funcionalidades

- ✅ Navegação entre páginas utilizando React Router
- ✅ Estruturação com componentes reutilizáveis
- ✅ Organização modular de pastas e arquivos
- ✅ Estilização com Sass modularizado
- ✅ Responsividade completa para todos os tamanhos de tela
- ✅ Animações e transições suaves
- ✅ Interface moderna e acessível

## 📄 Páginas

1. **Início** - Página principal com hero section e call-to-action
2. **Ações da Connect** - Galeria de cards com projetos sociais disponíveis
3. **Quem Somos** - Informações institucionais sobre a Connect
4. **Perfil** - Página de perfil do voluntário com estatísticas e informações

## 🛠️ Tecnologias Utilizadas

- **React 19.2.0** - Biblioteca JavaScript para construção de interfaces
- **React Router DOM 7.13.0** - Roteamento e navegação
- **Sass 1.97.3** - Pré-processador CSS para estilização modular
- **Vite 7.2.4** - Build tool e dev server

## 📁 Estrutura do Projeto

```
connect-platform/
├── src/
│   ├── assets/              # Imagens e recursos estáticos
│   ├── components/          # Componentes reutilizáveis
│   │   ├── NavBar/         # Barra de navegação
│   │   ├── Footer/         # Rodapé
│   │   ├── Button/         # Componente de botão
│   │   └── Card/           # Componente de card
│   ├── pages/              # Páginas da aplicação
│   │   ├── Inicio.jsx
│   │   ├── AcoesDaConnect.jsx
│   │   ├── QuemSomos.jsx
│   │   └── Perfil.jsx
│   ├── styles/             # Estilos globais e variáveis
│   │   ├── _variables.scss # Variáveis SCSS (cores, tamanhos, etc.)
│   │   └── global.scss     # Estilos globais
│   ├── App.jsx             # Componente principal
│   └── main.jsx            # Ponto de entrada da aplicação
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🚀 Como Executar o Projeto

### Pré-requisitos

- Node.js (versão 16 ou superior)
- npm ou yarn

### Instalação

1. Clone o repositório ou extraia os arquivos do projeto

2. Instale as dependências:
```bash
npm install
```

3. Execute o servidor de desenvolvimento:
```bash
npm run dev
```

4. Acesse a aplicação em `http://localhost:5173`

### Scripts Disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Cria a versão de produção
- `npm run preview` - Preview da versão de produção
- `npm run lint` - Executa o linter

## 🎨 Padrões de Design

### Componentes Reutilizáveis

O projeto utiliza componentes modulares e reutilizáveis:

- **Button**: Componente de botão com variantes (primary, secondary, outline, accent) e tamanhos (small, medium, large)
- **Card**: Componente de card para exibir ações sociais

### Variáveis SCSS

Todas as cores, tamanhos, espaçamentos e breakpoints estão centralizados no arquivo `_variables.scss`, facilitando manutenção e consistência.

### Responsividade

O projeto é totalmente responsivo com três breakpoints principais:
- Mobile: até 500px
- Tablet: 501px a 768px
- Desktop: 769px ou mais

## 🎯 Boas Práticas Implementadas

- ✅ Componentização modular
- ✅ Separação de responsabilidades
- ✅ CSS Modules para evitar conflitos de estilo
- ✅ Mixins SCSS para código reutilizável
- ✅ Nomenclatura semântica e consistente
- ✅ Acessibilidade (alt em imagens, aria-labels)
- ✅ Animações suaves e performáticas
- ✅ Mobile-first approach

## 📱 Responsividade

A aplicação foi desenvolvida com mobile-first approach e é completamente responsiva:

- Menu hambúrguer para dispositivos móveis
- Grid adaptativo para cards
- Imagens responsivas
- Tipografia fluida
- Layout flexível

## 🎨 Paleta de Cores

- **Primary**: #205691 (Azul principal)
- **Secondary**: #00AAFF (Azul claro)
- **Accent**: #278733 (Verde)
- **Background**: Gradientes suaves
- **Text**: #333333

## 📝 Licença

Este projeto foi desenvolvido para fins educativos como parte do desafio final de Front-End.

## 👥 Autores

- **Vai na Web & Empower** - Projeto educativo

---

<div align="center">
  Desenvolvido com ❤️ para transformar vidas através da tecnologia
</div>
