# AGENTS.md

## Projeto

Este repositório contém um protótipo comercial não oficial para a Gráfica PPC, localizada em Sorocaba, São Paulo.

O objetivo do protótipo é demonstrar como um novo site poderia:

- Modernizar a presença digital da empresa;
- Apresentar os serviços com mais clareza;
- Transmitir confiança e profissionalismo;
- Facilitar a solicitação de orçamentos;
- Encaminhar solicitações qualificadas para o WhatsApp;
- Funcionar corretamente em computadores e celulares.

Este é inicialmente um protótipo de prospecção comercial, não o site oficial da empresa.

## Tecnologias

Utilizar:

- Next.js com App Router;
- TypeScript;
- Tailwind CSS;
- ESLint;
- Componentes React reutilizáveis;
- next/image para imagens;
- Dados estruturados em arquivos TypeScript;
- npm como gerenciador de pacotes.

Não adicionar bibliotecas ou dependências sem necessidade clara.

## Arquitetura

Preferir a seguinte organização:

- src/app
- src/components
- src/components/layout
- src/components/sections
- src/components/ui
- src/data
- src/lib
- src/types
- public/images

Separar conteúdo, componentes, regras de negócio e dados.

Não colocar toda a página em um único componente.

## Direção visual

O site deve transmitir:

- Precisão;
- Agilidade;
- Organização;
- Confiança;
- Qualidade de impressão;
- Variedade de serviços.

Usar uma estética contemporânea, comercial e profissional.

Evitar:

- Glassmorphism;
- Transparências excessivas;
- Gradientes exagerados;
- Textos com degradê;
- Excesso de ícones;
- Emojis;
- Animações desnecessárias;
- Cards excessivamente arredondados;
- Sombras pesadas;
- Aparência genérica de template;
- Frases de efeito vazias;
- Layout infantil ou excessivamente colorido.

A hierarquia tipográfica, os espaçamentos e as imagens devem ser os principais recursos visuais.

## Conteúdo

Não inventar informações factuais sobre a PPC.

Não inventar:

- Tempo de mercado;
- Quantidade de clientes;
- Máquinas disponíveis;
- Prazos;
- Preços;
- Certificações;
- Depoimentos;
- Avaliações;
- Formas de entrega;
- Diferenciais não confirmados.

Quando uma informação real estiver ausente, utilizar marcadores claramente identificados, como:

- [CONFIRMAR TELEFONE]
- [CONFIRMAR ENDEREÇO]
- [CONFIRMAR HORÁRIO]
- [CONFIRMAR DIFERENCIAL]
- [SUBSTITUIR POR FOTO REAL]

Não apresentar imagens geradas por IA como fotografias reais da empresa.

## Imagens

Imagens geradas por IA podem ser utilizadas como ativos temporários para:

- Cartões de visita;
- Folders;
- Panfletos;
- Apostilas;
- Catálogos;
- Banners;
- Adesivos;
- Materiais corporativos;
- Composições gráficas abstratas.

Não gerar como se fossem reais:

- Fachada da PPC;
- Funcionários da PPC;
- Máquinas específicas da PPC;
- Interior da empresa;
- Trabalhos reais de clientes.

Todas as imagens temporárias devem ser facilmente substituíveis.

Não colocar textos importantes dentro das imagens.

## Página inicial

A homepage deve considerar as seguintes seções:

1. Cabeçalho;
2. Hero;
3. Categorias de serviços;
4. Produtos mais procurados;
5. Processo para solicitar orçamento;
6. Portfólio demonstrativo;
7. Diferenciais;
8. Área preparada para avaliações reais;
9. Perguntas frequentes;
10. Solicitação de orçamento;
11. Contato e localização;
12. Rodapé.

## Orçamento

O principal objetivo de conversão é conduzir o visitante para um orçamento pelo WhatsApp.

O fluxo deve permitir informar:

- Produto;
- Quantidade;
- Tamanho;
- Tipo de impressão;
- Material;
- Acabamento;
- Existência de arte pronta;
- Prazo desejado;
- Observações;
- Nome;
- WhatsApp.

O sistema deve montar uma mensagem organizada.

Enquanto o número oficial não estiver confirmado, não usar um número real aleatório. Centralizar o número em uma constante de configuração claramente marcada.

## Responsividade

Projetar inicialmente pensando no celular.

Testar pelo menos:

- 375 px;
- 768 px;
- 1024 px;
- 1440 px.

Não permitir:

- Rolagem horizontal;
- Textos cortados;
- Botões pequenos;
- Sobreposição de elementos;
- Cards apertados;
- Imagens deformadas.

## Acessibilidade

- Usar HTML semântico;
- Manter contraste suficiente;
- Criar estados de foco visíveis;
- Adicionar textos alternativos às imagens;
- Associar labels aos campos;
- Permitir navegação por teclado;
- Respeitar prefers-reduced-motion.

## Qualidade

Depois de cada etapa relevante:

- Executar o linter;
- Executar o build;
- Corrigir erros encontrados;
- Revisar arquivos alterados;
- Informar resumidamente o que foi modificado.

Não ocultar erros com soluções improvisadas.

## Processo de trabalho

Para alterações grandes:

1. Inspecionar o projeto;
2. Apresentar um plano;
3. Implementar por etapas;
4. Executar validações;
5. Revisar visualmente;
6. Resumir alterações e pendências.

Não implementar funcionalidades fora do escopo sem explicar a necessidade.

## Critério de conclusão

Uma etapa só deve ser considerada concluída quando:

- O código estiver organizado;
- O site compilar;
- O linter não apresentar erros;
- A interface estiver responsiva;
- Os principais botões funcionarem;
- Não houver informações empresariais inventadas;
- As pendências reais estiverem claramente identificadas.

## Ambiente de execução

- Utilizar Node.js 24 LTS;
- Registrar a versão principal em `.nvmrc`;
- Declarar a versão compatível no campo `engines` do `package.json`;
- Não reduzir a versão do Node sem justificativa técnica;
- Usar npm e manter o `package-lock.json` versionado.
