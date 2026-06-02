<div align="center">

# 🌱 HabitFlow — Rastreador de Hábitos

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38B2AC?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Recharts](https://img.shields.io/badge/Recharts-2-22C55E)](https://recharts.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

**App de rastreamento de hábitos com streak, gráficos de progresso e persistência offline.**  
Construído com React 18 + Vite + Tailwind CSS + Recharts.

[🌐 Ver ao vivo](https://danielamarallopescosta.github.io/habit-tracker) · [📧 Contato](mailto:danielamarallopescosta@gmail.com)

</div>

---

## ✨ Funcionalidades

- **CRUD completo** — criar, editar e deletar hábitos com nome, emoji, cor e categoria
- **Check diário** — marcar/desmarcar cada hábito como feito hoje com um clique
- **Streak automático** — calcula dias consecutivos em tempo real
- **Gráfico de área** — progresso diário dos últimos 7, 14 ou 30 dias (Recharts)
- **Mini heatmap** — visualização dos últimos 7 dias em cada card
- **Filtro por categoria** — saúde, estudos, desenvolvimento, pessoal
- **Exportar dados** — JSON ou CSV com um clique
- **Dark / Light Mode** — persistido no localStorage
- **100% offline** — todos os dados ficam no `localStorage` do navegador
- **Responsivo** — mobile-first, funciona de 320px a 4K
- **Acessível** — atributos ARIA, navegação por teclado, foco gerenciado no modal

---

## 🛠️ Stack

| Tecnologia | Versão | Uso |
|------------|--------|-----|
| React | 18 | UI components e state management |
| Vite | 5 | Build tool e dev server |
| Tailwind CSS | 3 | Utilitários de estilo |
| Recharts | 2 | Gráficos de área e barras |
| Lucide React | 0.383 | Ícones SVG |
| Context API | — | Estado global (sem Redux) |
| localStorage | nativo | Persistência offline |

---

## 📁 Estrutura de Pastas

```
habit-tracker/
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── src/
    ├── main.jsx              # Entry point React
    ├── App.jsx               # Componente raiz + Dashboard
    ├── index.css             # Tailwind base + utilitários
    ├── context/
    │   └── HabitsContext.jsx # Estado global: CRUD, tema, filtro, exportação
    ├── hooks/
    │   └── useLocalStorage.js# Hook genérico de persistência
    ├── utils/
    │   └── streakUtils.js    # Cálculo de streak, taxa, datas
    └── components/
        ├── Navbar.jsx        # Header com filtros e ações
        ├── StatsBar.jsx      # Cards de estatísticas (hoje, streak, taxa)
        ├── HabitCard.jsx     # Card individual com check, heatmap, streak
        ├── HabitModal.jsx    # Modal criar/editar com picker emoji/cor/dias
        ├── ProgressChart.jsx # Gráfico de área + barras por hábito
        └── Toast.jsx         # Notificação flutuante
```

---

## 🚀 Como rodar localmente

```bash
# Clone o repositório
git clone https://github.com/danielamarallopescosta/habit-tracker.git
cd habit-tracker

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
# Acesse: http://localhost:5173

# Build para produção
npm run build

# Preview do build
npm run preview
```

**Pré-requisitos:** Node.js 18+ e npm 9+

---

## 📦 Como publicar no GitHub

```bash
git init
git add .
git commit -m "feat: initial HabitFlow setup with React + Vite + Tailwind"
git remote add origin https://github.com/danielamarallopescosta/habit-tracker.git
git branch -M main
git push -u origin main
```

---

## 🌐 Deploy no GitHub Pages

```bash
# 1. Instale o plugin de deploy
npm install --save-dev gh-pages

# 2. Adicione ao package.json:
#    "homepage": "https://danielamarallopescosta.github.io/habit-tracker",
#    "scripts": { "deploy": "gh-pages -d dist" }

# 3. Build e deploy
npm run build
npm run deploy
```

**Alternativa recomendada — Vercel:**
1. Acesse [vercel.com](https://vercel.com) e importe o repositório
2. Framework: **Vite** (detectado automaticamente)
3. Clique em **Deploy** — URL gerada em ~30 segundos

---

## 📝 Histórico de commits sugerido

```
feat: scaffold React + Vite + Tailwind project
feat: add HabitsContext with CRUD and localStorage
feat: add useLocalStorage hook
feat: add streak and completion rate utils
feat: add Navbar with theme toggle and category filter
feat: add StatsBar with daily progress, streak and rate
feat: add HabitCard with mini heatmap and check button
feat: add HabitModal with emoji, color and day pickers
feat: add ProgressChart with recharts area chart
feat: add JSON and CSV export
feat: add Toast notification component
style: polish dark mode and responsive layout
docs: add complete README
```

---

## ✅ Checklist antes de publicar

- [ ] Testar criação, edição e exclusão de hábitos
- [ ] Verificar persistência após recarregar a página
- [ ] Testar dark mode e light mode
- [ ] Testar no mobile (320px)
- [ ] Verificar exportação JSON e CSV
- [ ] Atualizar link da demo no README após deploy
- [ ] Rodar `npm run build` sem erros

---

## 🔮 Melhorias futuras

- [ ] Notificações push diárias (Web Push API + Service Worker)
- [ ] Heatmap anual estilo GitHub
- [ ] Metas com prazo e progresso percentual
- [ ] Reordenar hábitos via drag-and-drop
- [ ] Importar dados de JSON
- [ ] Compartilhar streak via link
- [ ] Autenticação + sync na nuvem (Firebase ou Supabase)
- [ ] PWA instalável (manifest + service worker)
- [ ] Testes unitários com Vitest

---

## 📄 Licença

MIT — use, modifique e distribua à vontade.

---

<div align="center">
Desenvolvido por <strong>Daniel Costa</strong> · <a href="mailto:danielamarallopescosta@gmail.com">danielamarallopescosta@gmail.com</a>
</div>
