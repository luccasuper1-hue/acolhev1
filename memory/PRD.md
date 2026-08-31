# PRD — Acolhe (Protótipo educacional)

## Problem Statement (original)
Plataforma web chamada ACOLHE, voltada para estudantes do Ensino Médio que enfrentam dificuldades emocionais e desejam conversar com um profissional de Psicologia. Este é um protótipo educacional de alta fidelidade, desenvolvido por estudantes, para uma apresentação de projeto/modelo de negócio. Não substitui terapia, não processa pagamentos reais, não realiza atendimento psicológico real.

## Personas
- **Estudante do Ensino Médio (P0):** quer encontrar um primeiro passo simples para conversar, sem se comprometer com terapia recorrente. Deseja escolher um assunto, ver profissionais e agendar rapidamente.
- **Profissional de Psicologia (P1):** consideraria se cadastrar futuramente como canal de aquisição; usaria um painel para ver próximas conversas e disponibilidade.
- **Instituição / Escola (P2):** poderia contratar/subsidiar acessos para alunos, ampliando portas de entrada ao cuidado.

## Core Requirements (static)
- Identidade visual lilás/branco + detalhes mint. Nada de infantilização, nada de estética de clínica.
- Storytelling completo na Home (problema → lacuna → solução → como funciona → assuntos → modelo de negócio → FAQ → CTA).
- Fluxo do estudante em uma decisão por vez (assunto → profissional → duração → dia/hora → resumo → pagamento demo → confirmação → sala virtual demo → pós-conversa).
- Login demonstrativo em memória (sem persistência, sem coleta de dados reais).
- Painel do profissional demonstrativo (stats, próximos atendimentos, disponibilidade).
- Mobile como prioridade (bottom nav, categorias empilhadas, tipografia responsiva).
- Disclaimers em pontos críticos: perfil demonstrativo, formulário demo, checkout demo, sala demo.

## Architecture / Stack
- Frontend: React 19 + react-router 6, Tailwind + CSS custom em `/app/frontend/src/App.css`.
- State: dois React Contexts — `AuthProvider` (`/app/frontend/src/auth.js`) e `BookingProvider` (`/app/frontend/src/booking.js`), ambos in-memory.
- Dados demo estáticos: `/app/frontend/src/data.js` (categorias, profissionais, durações, dias, horários).
- Sem backend real. Sem banco de dados. Sem integrações externas.

## Implemented (Feb 2026)
- [Feb 27] Home completa com Hero interativo, seção "A lacuna", categorias, passos, seção "Modelo em construção" (grid de 3 pilares), FAQ interativo (5 perguntas), CTA final e footer.
- [Feb 27] 5 páginas informativas: `/como-funciona`, `/para-estudantes`, `/profissionais` (com formulário demo), `/instituicoes` (chip "Futuro · em validação"), `/privacidade`.
- [Feb 27] App do estudante `/app` com sidebar (desktop) + bottom-nav (mobile), tela inicial com card "Próxima conversa" e grid de 10 assuntos.
- [Feb 27] Fluxo completo: seleção de assunto → lista de profissionais com busca/filtros de disponibilidade e duração + estado vazio → perfil do profissional com seletor de duração interativo → calendário com dias/horários demo → resumo do agendamento → checkout demonstrativo (Pix + Cartão com painéis distintos) → confirmação → sala virtual demo com cronômetro real (setTimeout).
- [Feb 27] Login demo (estudante + profissional) com credenciais fixas, mensagens de erro e redirect via `?next=`.
- [Feb 27] Dashboard do profissional em `/profissional-dashboard` com 3 stats, 3 próximos atendimentos fictícios e barra de disponibilidade.
- [Feb 27] BookingContext propaga estado de agendamento (profissional/assunto/duração/dia/hora) do perfil até a confirmação/sessão.
- [Feb 27] Responsivo em 320/375/414px; sem overflow horizontal.
- [Feb 27] SEO básico: title, meta description, favicon default do template.

## Backlog / Not Yet Built
- **P1:** Onboarding com 4 telas na primeira visita ao `/app` (spec 22).
- **P1:** Página "Ajuda imediata" com orientações (spec 39) — atualmente coberta pelo disclaimer inline.
- **P1:** Página `/app/agenda` separada da tela inicial do App (agenda como aba isolada).
- **P2:** Roadmap "De protótipo a produto" e "E se isso crescer?" (specs 69–70) — parcialmente coberto pela seção "Modelo em construção".
- **P2:** Card "Não encontrei o que estou sentindo" na Home (fora do /app).
- **P2:** Área de depoimentos + placeholders para dados reais de pesquisa (specs 46–47).
- **P3:** Split de `App.js` em `pages/` e `components/` reais (atualmente é um arquivo denso mas modularizado por função).

## Test credentials
Ver `/app/memory/test_credentials.md`.

## Test reports
- `/app/test_reports/iteration_2.json` — 85% (4 defeitos HIGH/MEDIUM)
- `/app/test_reports/iteration_3.json` — 100% dos cenários de regressão (apenas 3 itens cosméticos LOW restantes)
