# Academia Antifraude Brasil

Academia Antifraude Brasil e uma aplicacao web educacional criada para ajudar pessoas fisicas, autonomos, MEIs, PMEs e equipes corporativas a reconhecer, prevenir e responder a golpes digitais e financeiros comuns no Brasil.

O projeto funciona como um MVP de plataforma antifraude: ele combina biblioteca de golpes, catalogo de cursos, diagnostico de risco, simuladores interativos, dashboard de progresso, central de resposta rapida e uma area de solucoes para empresas. A proposta e transformar conteudo de seguranca em uma experiencia pratica, guiada e segmentada por perfil de risco.

## Objetivo do projeto

O objetivo central da Academia Antifraude Brasil e oferecer educacao acessivel e acionavel contra fraudes. Em vez de apenas explicar conceitos de seguranca digital, a plataforma organiza a jornada do usuario em etapas:

1. Entender quais golpes estao em alta.
2. Identificar vulnerabilidades pessoais ou corporativas.
3. Estudar cursos e trilhas recomendadas.
4. Praticar com cenarios simulados.
5. Acompanhar progresso e certificados.
6. Consultar protocolos de resposta caso ja tenha sido vitima.

A aplicacao foi desenhada para tratar golpes como Pix errado, clonagem de WhatsApp, falso comprovante, falsa central bancaria, phishing, QR Code falso, engenharia social, fraudes em marketplace, credential stuffing, bypass de MFA/2FA e outros riscos recorrentes.

## Publico-alvo

A plataforma atende diferentes perfis, cada um com necessidades e riscos especificos:

- Pessoa fisica: protecao de contas pessoais, WhatsApp, Pix, senhas, compras online e redes sociais.
- Autonomo e MEI: seguranca em recebimentos, comprovantes, vendas online, clientes e documentos.
- PMEs: protecao de financeiro, colaboradores, fornecedores, acessos e dados empresariais.
- Times corporativos: trilhas por area, onboarding, indicadores, certificados e gestao de treinamento.
- Colaboradores: orientacao sobre phishing corporativo, engenharia social, e-mail e home office seguro.

## Principais funcionalidades

### Home

A pagina inicial apresenta a proposta da plataforma, os golpes em alta, trilhas por perfil, cursos em destaque, beneficios, depoimentos e chamadas para diagnostico, biblioteca de golpes e solucoes empresariais.

Ela tambem simula indicadores de impacto como alunos protegidos, golpes catalogados, avaliacao media e taxa de satisfacao.

### Biblioteca de Golpes

A biblioteca funciona como um hub de consulta sobre fraudes aplicadas no Brasil. Ela possui:

- Busca por palavra-chave.
- Filtros por categoria, perfil, nivel de risco e formato.
- Ordenacao por mais lidos, mais recentes e essenciais.
- Cards com nivel de risco, categoria, formato, vitimas estimadas e data de atualizacao.
- Sidebar com golpes em alta, checklists e cursos relacionados.

As categorias incluem Pix, WhatsApp, phishing, engenharia social, golpes bancarios, marketplace, falso comprovante, falsa central, QR Code, conta laranja, clonagem de conta, credential stuffing, redes sociais, MFA/2FA e resposta a incidentes.

### Paginas de golpes

O projeto possui uma pagina generica de detalhe de golpe e tambem paginas dedicadas para golpes especificos:

- Clonagem de WhatsApp.
- Golpe do falso comprovante.
- Golpe do Pix errado.
- Falsa central bancaria.

A pagina de detalhe explica como o golpe funciona, sinais de alerta, medidas de prevencao, o que fazer se foi vitima, checklist interativo e quiz rapido para fixacao.

### Catalogo de Cursos

O catalogo organiza cursos e trilhas de aprendizagem antifraude. Ele inclui:

- Busca de cursos.
- Filtros por nivel e duracao.
- Abas para todos os cursos e cursos por trilha.
- Cards com instrutor, duracao, nivel, formato, alunos, avaliacao e imagem.

Exemplos de cursos presentes no MVP:

- Fundamentos de Seguranca Digital.
- Protecao Financeira: Golpes Bancarios.
- Engenharia Social: Como se Proteger.
- Seguranca em E-commerce.
- Protecao de Dados Pessoais (LGPD).
- Golpes em Investimentos.

### Detalhe de Curso

A pagina de detalhe de curso apresenta uma experiencia de curso online com:

- Hero com titulo, subtitulo, instrutor, duracao, alunos e avaliacao.
- Preview em video.
- Lista do que esta incluido.
- Modulos e aulas em formato de acordeao.
- Progresso de aulas concluidas.
- Dados do instrutor.
- Avaliacoes de alunos.
- FAQ.
- CTA para iniciar ou salvar o curso.

### Diagnostico de Risco

O diagnostico conduz o usuario por uma avaliacao em tres etapas:

1. Selecao de perfil.
2. Perguntas sobre habitos digitais e financeiros.
3. Resultado com nivel de risco, indice de protecao, score por categoria, cursos recomendados e checklists essenciais.

As perguntas abordam Pix, WhatsApp, autenticacao em dois fatores, senhas, vendas online e historico de golpes sofridos. O resultado classifica o risco como baixo, moderado, alto ou critico.

### Simulador "E Golpe ou Nao?"

O simulador cria uma experiencia pratica de tomada de decisao. O usuario analisa cenarios realistas e responde se a situacao e golpe ou segura.

Cenarios incluidos:

- E-mail falso de banco.
- Mensagem de WhatsApp pedindo dinheiro.
- Comprovante Pix suspeito.
- Ligacao de falsa central bancaria.
- Notificacao legitima de app bancario.

Cada resposta gera feedback imediato, explicacao, sinais de alerta e pontuacao. Ao final, a plataforma mostra taxa de acerto, pontos, badge conquistado e revisao dos cenarios.

### Dashboard do Aluno

O dashboard simula uma area logada para acompanhamento de progresso. Ele mostra:

- Saudacao personalizada.
- Nivel, pontos e streak do usuario.
- Meta semanal.
- Visao geral de cursos, horas estudadas, certificados e quizzes.
- Grafico de atividade semanal com Recharts.
- Cursos em andamento.
- Simulados pendentes.
- Recomendacoes personalizadas.
- Alertas recentes.
- Certificados.
- Conteudos salvos.

### Central de Resposta Rapida

A central orienta usuarios que suspeitam ter caido em um golpe. O usuario escolhe o tipo de incidente e recebe um protocolo com passos, evidencias para guardar e contatos importantes.

Incidentes contemplados:

- WhatsApp clonado.
- Pix suspeito.
- Comprovante falso.
- Cartao clonado.
- Conta bancaria invadida.
- Phishing.

Importante: a central e uma ferramenta de orientacao e nao substitui boletim de ocorrencia, contato com banco, suporte oficial ou autoridades competentes.

### Area para Empresas

A area empresarial apresenta a proposta B2B da plataforma. Ela cobre:

- Dores empresariais causadas por fraudes.
- Trilhas por equipe: financeiro, atendimento, RH, comercial e lideranca.
- Formatos de treinamento: assincrono, workshop ao vivo e onboarding.
- Indicadores de resultado como taxa de conclusao, reducao de incidentes, satisfacao e ROI.
- Preview de dashboard executivo.
- Formulario para solicitar proposta personalizada.

### Login e Cadastro

A aplicacao possui uma tela visual de autenticacao com abas para login e cadastro. O cadastro permite alternar entre pessoa fisica e empresa. No estado atual, os formularios sao apenas frontend e nao estao conectados a um backend real.

### Apresentacao Institucional

A rota de apresentacao traz um deck interativo dentro da propria aplicacao. Ele descreve o problema, a solucao, publico-alvo, funcionalidades, modelo de negocio, arquitetura tecnologica, roadmap, impacto esperado e proximos passos.

## Rotas da aplicacao

| Rota | Descricao |
| --- | --- |
| `/` | Pagina inicial |
| `/golpes` | Biblioteca de golpes |
| `/golpes/:id` | Detalhe generico de golpe |
| `/golpes/whatsapp-clonagem` | Guia sobre clonagem de WhatsApp |
| `/golpes/falso-comprovante` | Guia sobre falso comprovante |
| `/golpes/pix-errado` | Guia sobre Pix errado |
| `/golpes/falsa-central` | Guia sobre falsa central bancaria |
| `/cursos` | Catalogo de cursos |
| `/cursos/:id` | Detalhe de curso |
| `/dashboard` | Dashboard do aluno |
| `/diagnostico` | Diagnostico de risco |
| `/empresas` | Area para empresas |
| `/simulador` | Simulador de golpes |
| `/central` | Central de resposta rapida |
| `/login` | Login e cadastro |
| `/apresentacao` | Apresentacao institucional |

## Stack tecnica

O projeto foi construido com foco em frontend moderno e prototipagem rapida.

- React 18.
- TypeScript.
- Vite 6.
- React Router 7.
- Tailwind CSS 4.
- Radix UI para componentes acessiveis.
- Lucide React para icones.
- Recharts para graficos.
- Motion e bibliotecas auxiliares de UI.
- MUI instalado como dependencia complementar.

## Estrutura de pastas

```text
.
|-- src
|   |-- app
|   |   |-- App.tsx
|   |   |-- routes.tsx
|   |   |-- components
|   |   |   |-- layout
|   |   |   |   |-- Header.tsx
|   |   |   |   |-- Footer.tsx
|   |   |   |   `-- RootLayout.tsx
|   |   |   |-- media
|   |   |   `-- ui
|   |   `-- pages
|   |       |-- Home.tsx
|   |       |-- BibliotecaGolpes.tsx
|   |       |-- CatalogoCursos.tsx
|   |       |-- CursoDetail.tsx
|   |       |-- Dashboard.tsx
|   |       |-- DiagnosticoRisco.tsx
|   |       |-- Simulador.tsx
|   |       |-- CentralResposta.tsx
|   |       |-- AreaEmpresas.tsx
|   |       |-- LoginCadastro.tsx
|   |       |-- Apresentacao.tsx
|   |       `-- golpes
|   |-- styles
|   |   |-- index.css
|   |   |-- tailwind.css
|   |   |-- theme.css
|   |   `-- fonts.css
|   `-- main.tsx
|-- guidelines
|-- index.html
|-- package.json
|-- postcss.config.mjs
`-- vite.config.mjs
```

## Como executar localmente

Instale as dependencias:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Gere uma build de producao:

```bash
npm run build
```

## Scripts disponiveis

| Comando | Funcao |
| --- | --- |
| `npm run dev` | Inicia o Vite em modo desenvolvimento |
| `npm run build` | Gera a build de producao |

## Estado atual do MVP

O projeto esta implementado como uma aplicacao frontend. Grande parte dos dados exibidos nas telas esta declarada diretamente nos componentes React, funcionando como conteudo mockado para validar experiencia, fluxo, design e proposta de produto.

Ainda nao ha integracao real com:

- Banco de dados.
- Autenticacao persistente.
- Backend/API.
- Emissao real de certificados.
- Download real de PDFs.
- Envio real dos formularios.
- Pagamentos ou planos.
- IA real para diagnostico e recomendacoes.

Esses pontos aparecem no proprio produto e na apresentacao como evolucoes futuras, com indicacao de tecnologias como Supabase, PostgreSQL, Row Level Security, funcoes serverless e recursos de IA.

## Roadmap sugerido

Proximas evolucoes tecnicas naturais para transformar o MVP em produto funcional:

1. Criar camada de dados para cursos, golpes, usuarios, progresso e certificados.
2. Integrar autenticacao com e-mail, senha, provedores sociais e recuperacao de conta.
3. Persistir respostas do diagnostico e historico de simuladores.
4. Implementar emissao e download de certificados.
5. Conectar formularios a um backend ou CRM.
6. Adicionar area administrativa para cadastro de novos golpes e cursos.
7. Criar sistema de planos, pagamentos e controle de acesso.
8. Implementar alertas reais e conteudo atualizado por equipe editorial.
9. Adicionar testes automatizados e pipeline de CI.

## Observacoes importantes

- A plataforma tem carater educacional e preventivo.
- Conteudos de resposta a incidentes devem ser tratados como orientacao inicial.
- Casos reais de fraude exigem contato com banco, autoridades, plataformas oficiais e profissionais especializados quando necessario.
- Algumas metricas exibidas no MVP sao demonstrativas e servem para comunicar a proposta de valor do produto.

## Resumo

A Academia Antifraude Brasil e um MVP robusto de uma plataforma de educacao antifraude para o mercado brasileiro. Ela organiza conhecimento sobre golpes em uma experiencia completa: consulta, aprendizado, diagnostico, pratica, acompanhamento e resposta rapida. O projeto ja apresenta uma base visual e funcional ampla para evoluir em direcao a um produto real com backend, autenticacao, conteudo dinamico, certificados e recursos corporativos.
