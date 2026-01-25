## 📊 Resultados e Comparação

### 🔴 Antes (Projeto Legado)
Análise realizada na estrutura original em HTML/JS puro. 

![Relatório Lighthouse Inicial](./public/screenshots/antes.png)

* **Performance:** 100 🟢
* **Acessibilidade:** 88 🟠 (Gargalo: falta de semântica e labels)
* **SEO:** 90 🟢 (Gargalo: falta de meta tags dinâmicas)

---

### 🟢 Depois (Next.js 15 + SCSS)
Análise realizada após a migração para o ambiente profissional.

![Relatório Lighthouse Final](./public/screenshots/depois.png)

* **Melhorias:** Implementação de `Metadata API`, tags semânticas e `Aria-labels`.
