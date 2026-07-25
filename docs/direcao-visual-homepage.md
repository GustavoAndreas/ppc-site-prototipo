# Direção visual e estrutura da homepage

## Status do documento

Definição inicial para o protótipo comercial não oficial da Gráfica PPC.

Este documento orienta a futura implementação da homepage. Ele não confirma
informações comerciais da empresa e não autoriza a publicação do protótipo como
site oficial.

## Objetivo da experiência

A homepage deve permitir que uma pessoa:

1. Entenda rapidamente que se trata de uma empresa do segmento gráfico;
2. Encontre categorias e produtos sem percorrer textos longos;
3. Saiba quais informações preparar para pedir um orçamento;
4. Identifique com clareza o caráter demonstrativo do portfólio;
5. Chegue ao fluxo de orçamento pelo WhatsApp.

O protótipo deve transmitir precisão, agilidade, organização, confiança,
qualidade de impressão e variedade de serviços sem recorrer a afirmações
factuais não confirmadas.

## Conceito visual

### Ideia central

**Precisão editorial com energia de produção gráfica.**

A composição deve lembrar um material editorial bem diagramado: alinhamentos
firmes, áreas de respiro, títulos objetivos, imagens em proporções controladas e
pequenos elementos de registro gráfico. A referência à impressão deve aparecer
de forma sutil, sem transformar a interface em uma simulação literal de
gráfica, catálogo ou folha de prova.

### Características

- Layout predominantemente claro;
- Base neutra e profissional;
- Contraste alto para leitura e conversão;
- Cor de ação usada com disciplina;
- Bordas finas e cantos discretos;
- Seções alternadas por ritmo, não por efeitos;
- Fotografia ou composição de produto como apoio, nunca como fundo de texto;
- Ícones apenas quando melhorarem a compreensão;
- Movimento restrito a estados funcionais e respeitando
  `prefers-reduced-motion`.

### O que evitar

- Gradientes decorativos;
- Texto com degradê;
- Glassmorphism ou transparências;
- Sombras pesadas;
- Cards flutuantes em excesso;
- Cantos excessivamente arredondados;
- Carrossel automático;
- Contadores, métricas ou selos sem fonte confirmada;
- Linguagem promocional genérica;
- Imagens que aparentem registrar a estrutura real da PPC.

## Sistema visual proposto

### Cores

| Papel | Cor | Uso |
| --- | --- | --- |
| Fundo principal | `#F7F6F2` | Superfície editorial quente |
| Superfície | `#FFFFFF` | Cards, formulário futuro e áreas de conteúdo |
| Texto principal | `#151A22` | Títulos e textos de maior contraste |
| Texto secundário | `#56606E` | Descrições e informações auxiliares |
| Linha | `#D8DCE2` | Divisores, bordas e estados neutros |
| Azul PPC provisório | `#155EEF` | Links, foco e chamadas principais |
| Azul escuro | `#0C2856` | Seções institucionais e rodapé |
| Ciano técnico | `#10A8C5` | Pequenos detalhes e marcadores |
| Sucesso/WhatsApp | `#168A4B` | Ação de WhatsApp, somente quando configurada |

As cores são decisões do protótipo e não devem ser apresentadas como identidade
visual oficial da PPC. Antes da implementação final, confirmar se existe manual
de marca, logotipo vetorial e paleta oficial.

### Tipografia

Usar inicialmente uma pilha de fontes do sistema, sem adicionar dependências:

```css
font-family: Arial, Helvetica, sans-serif;
```

Diretrizes:

- Títulos com peso 700 e entrelinha compacta;
- Texto corrido entre 16 e 18 px;
- Rótulos em 12 a 14 px, peso 700 e espaçamento discreto;
- Largura máxima de 65 a 72 caracteres para leitura;
- Escala fluida com `clamp()` nos títulos principais;
- Não usar caixa alta em parágrafos ou chamadas longas.

### Espaçamento e grade

- Unidade base: 4 px;
- Espaçamentos recorrentes: 8, 12, 16, 24, 32, 48, 64 e 96 px;
- Container máximo: 1200 px;
- Margem móvel: 20 px;
- Margem a partir de 768 px: 32 px;
- Grade desktop: 12 colunas;
- Grade tablet: 8 colunas;
- Grade móvel: 4 colunas;
- Seções com 64 px no móvel e até 112 px no desktop.

### Formas e acabamento

- Bordas de 1 px;
- Raio padrão entre 4 e 8 px;
- Botões com altura mínima de 48 px;
- Sombras, quando indispensáveis, curtas e de baixa opacidade;
- Estados de foco com contorno visível de 2 px e afastamento de 2 px.

## Arquitetura da homepage

### 1. Cabeçalho

**Objetivo:** identificar a marca, oferecer navegação curta e manter a ação de
orçamento acessível.

Conteúdo:

- Área reservada para o logotipo oficial;
- Identificação explícita de protótipo enquanto necessário;
- Links âncora: Serviços, Produtos, Como funciona, Portfólio e Contato;
- Botão “Solicitar orçamento”.

Comportamento:

- No móvel, navegação recolhida com botão acessível;
- Não manter menu fixo se ele reduzir excessivamente a área útil;
- O botão não deve abrir um número real até o telefone ser confirmado.

### 2. Hero

**Objetivo:** apresentar a proposta do site e conduzir para serviços ou
orçamento.

Estrutura:

- Rótulo: “Gráfica em Sorocaba” somente após confirmação editorial;
- Título objetivo, sem superlativos;
- Texto curto descrevendo a organização dos serviços no protótipo;
- CTA principal: “Solicitar orçamento”;
- CTA secundário: “Ver produtos”;
- Área visual reservada para composição demonstrativa de materiais gráficos.

Conteúdo ainda necessário:

- [CONFIRMAR POSICIONAMENTO PRINCIPAL]
- [CONFIRMAR ESCOPO DE ATENDIMENTO]
- [SUBSTITUIR POR IMAGEM APROVADA]

### 3. Categorias de serviços

**Objetivo:** reduzir a busca inicial por meio de grupos reconhecíveis.

Apresentação:

- Grade com 2 colunas no móvel e 3 ou 4 no desktop;
- Nome, descrição de uma linha e indicação textual de navegação;
- Até seis categorias na primeira visualização;
- Sem ícone quando o nome for suficiente.

Pendência:

- [CONFIRMAR CATEGORIAS E NOMENCLATURAS]

### 4. Produtos mais procurados

**Objetivo:** oferecer atalhos para solicitações frequentes sem afirmar dados
de procura não comprovados.

Enquanto não houver confirmação, o título visível deve ser
“Produtos em destaque” e não “Mais procurados”.

Apresentação:

- Lista editorial ou grade de produtos;
- Proporção consistente para futuras imagens;
- Informações apenas descritivas, sem preço ou prazo;
- Ação “Pedir orçamento deste produto”.

Pendência:

- [CONFIRMAR PRODUTOS EM DESTAQUE]

### 5. Processo para solicitar orçamento

**Objetivo:** mostrar quais informações ajudam a preparar uma solicitação.

Etapas propostas:

1. Escolha o produto;
2. Informe medidas, quantidade, material e acabamento;
3. Indique se possui arte pronta e o prazo desejado;
4. Envie os dados pelo WhatsApp.

O texto não deve prometer retorno, prazo de produção ou disponibilidade.

### 6. Portfólio demonstrativo

**Objetivo:** demonstrar como os trabalhos podem ser apresentados no futuro.

Regras:

- Identificação permanente: “Imagens demonstrativas”;
- Filtros apenas se houver volume suficiente;
- Nenhuma peça deve ser atribuída a cliente real;
- Não simular fachada, equipe, máquinas ou interior da PPC;
- Preparar todos os ativos para substituição simples em `public/images`.

Pendência:

- [SUBSTITUIR POR TRABALHOS REAIS AUTORIZADOS]

### 7. Diferenciais

**Objetivo:** reservar uma área para argumentos comerciais comprovados.

Não publicar diferenciais genéricos como fatos. Na fase de protótipo, usar
blocos explicitamente marcados:

- [CONFIRMAR DIFERENCIAL 1]
- [CONFIRMAR DIFERENCIAL 2]
- [CONFIRMAR DIFERENCIAL 3]

### 8. Área preparada para avaliações reais

**Objetivo:** definir o componente sem fabricar prova social.

Estado inicial:

- Não exibir estrelas, notas ou depoimentos;
- Manter a seção fora da homepage até existirem avaliações autorizadas;
- Preparar estrutura futura com nome, texto, fonte e autorização.

Pendência:

- [INSERIR SOMENTE AVALIAÇÕES REAIS E AUTORIZADAS]

### 9. Perguntas frequentes

**Objetivo:** reduzir dúvidas antes do orçamento.

Perguntas candidatas, sujeitas à confirmação:

- Quais informações são necessárias para solicitar um orçamento?
- Posso enviar uma arte pronta?
- Quais formatos de arquivo são aceitos?
- Como informar medidas e acabamento?
- Como acompanho a solicitação?

Não publicar respostas sobre prazos, entrega, pagamento ou produção sem
validação da PPC.

### 10. Solicitação de orçamento

**Objetivo:** conduzir ao futuro fluxo estruturado de WhatsApp.

Nesta etapa, apresentar somente chamada e resumo dos dados que serão
solicitados. O formulário e a montagem da mensagem pertencem a uma fase
posterior.

Regras futuras:

- Número centralizado em configuração;
- Nenhum número aleatório;
- Validação e labels acessíveis;
- Revisão da mensagem antes da abertura do WhatsApp.

### 11. Contato e localização

**Objetivo:** concentrar dados oficiais de contato.

Conteúdo:

- [CONFIRMAR TELEFONE]
- [CONFIRMAR ENDEREÇO]
- [CONFIRMAR HORÁRIO]
- Mapa somente após confirmação do endereço e necessidade;
- Não afirmar área de entrega ou atendimento.

### 12. Rodapé

**Objetivo:** encerrar a navegação e reforçar a condição do protótipo.

Conteúdo:

- Área de marca;
- Links de navegação;
- Dados confirmados de contato;
- Aviso “Protótipo comercial não oficial”;
- Créditos e informações legais somente quando definidos.

## Ritmo da página

Ordem visual recomendada:

1. Entrada clara e direta;
2. Exploração por categoria;
3. Exploração por produto;
4. Explicação do processo;
5. Demonstração visual;
6. Evidências confirmadas;
7. Resolução de dúvidas;
8. Conversão;
9. Contato.

Alternar seções densas e abertas. Evitar uma sequência longa de cards com o
mesmo peso visual.

## Responsividade

### 375 px

- Uma coluna para conteúdo principal;
- Categorias em duas colunas apenas se cada item permanecer legível;
- CTAs empilhados e com largura total;
- Títulos sem quebras artificiais;
- Navegação recolhida.

### 768 px

- Grade intermediária de 8 colunas;
- Hero ainda prioritariamente vertical;
- Produtos em duas colunas;
- Processo com duas colunas ou sequência vertical.

### 1024 px

- Hero em composição assimétrica de texto e imagem;
- Categorias em três colunas;
- Processo em quatro etapas alinhadas;
- Navegação completa quando houver espaço real.

### 1440 px

- Conteúdo limitado a 1200 px;
- Aumento de respiro, não de densidade;
- Imagens maiores sem ampliar excessivamente textos;
- Nenhuma seção deve ocupar toda a largura apenas para preencher espaço.

## Acessibilidade

- Um único `h1`;
- Hierarquia sequencial de títulos;
- Regiões semânticas com `header`, `nav`, `main`, `section` e `footer`;
- Links e botões com nomes independentes de contexto visual;
- Alvos interativos com pelo menos 44 × 44 px;
- Contraste mínimo WCAG AA;
- Foco sempre visível;
- Menu móvel operável por teclado e leitor de tela;
- Texto alternativo descritivo para imagens informativas;
- `alt=""` para imagens estritamente decorativas;
- Nenhuma informação transmitida apenas por cor.

## Componentização prevista

```text
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── layout/
│   │   ├── SiteHeader.tsx
│   │   └── SiteFooter.tsx
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── ServiceCategoriesSection.tsx
│   │   ├── FeaturedProductsSection.tsx
│   │   ├── QuoteProcessSection.tsx
│   │   ├── PortfolioSection.tsx
│   │   ├── DifferentialsSection.tsx
│   │   ├── ReviewsSection.tsx
│   │   ├── FaqSection.tsx
│   │   ├── QuoteCalloutSection.tsx
│   │   └── ContactSection.tsx
│   └── ui/
│       ├── ButtonLink.tsx
│       ├── Container.tsx
│       └── SectionHeading.tsx
├── data/
│   ├── navigation.ts
│   ├── services.ts
│   ├── products.ts
│   ├── process.ts
│   └── faq.ts
├── lib/
│   └── site-config.ts
└── types/
    └── content.ts
```

Criar somente os componentes necessários em cada etapa; a árvore representa o
destino arquitetural, não uma exigência de arquivos vazios.

## Critérios para imagens futuras

- Não gerar imagens nesta etapa;
- Definir proporções antes da produção dos ativos;
- Hero: preferencialmente 4:3 ou composição equivalente;
- Produtos: preferencialmente 4:3;
- Portfólio: grade capaz de receber 4:3 e 1:1 sem deformação;
- Não inserir texto essencial dentro das imagens;
- Usar `next/image` quando os ativos forem adicionados;
- Manter nomeação semântica e origem documentada;
- Identificar claramente todo ativo temporário ou demonstrativo.

## Conteúdo que precisa de confirmação

- Logotipo e manual de marca;
- Telefone e WhatsApp;
- Endereço;
- Horário;
- Categorias e lista de produtos;
- Diferenciais;
- Formatos de arquivo aceitos;
- Processo real de atendimento;
- Trabalhos reais autorizados;
- Avaliações reais autorizadas;
- Políticas comerciais e legais aplicáveis.

## Critérios para iniciar a implementação

A primeira implementação da homepage pode começar quando:

1. Esta direção visual estiver aprovada;
2. A ordem das seções estiver aprovada;
3. For decidido quais seções entram com placeholders;
4. Houver uma decisão sobre logotipo provisório ou apenas tipográfico;
5. O conteúdo não confirmado continuar claramente marcado;
6. O uso futuro de imagens demonstrativas estiver separado de fotografias reais.
