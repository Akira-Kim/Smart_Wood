<div align="center">
  <h1>Smart Wood Studio</h1>
  <p><strong>Model Import · Visualization · Lightweight Editing · Nesting</strong></p>

  <a href="#status-do-projeto">
    <img src="https://img.shields.io/badge/Status-Planning%20%26%20Architecture-2563EB?style=for-the-badge&logo=github&logoColor=white" alt="Project status" />
  </a>
  <a href="#vis%C3%A3o-geral">
    <img src="https://img.shields.io/badge/Platform-Web-F2CC59?style=for-the-badge&logo=googlechrome&logoColor=17243B" alt="Web platform" />
  </a>
  <a href="#arquitetura-prevista">
    <img src="https://img.shields.io/badge/Core-JavaScript%20%2F%20TypeScript-17243B?style=for-the-badge&logo=javascript&logoColor=F7DF1E" alt="JavaScript and TypeScript" />
  </a>
  <br />
  <a href="./proposta/DOCUMENTACAO_SMART_WOOD_STUDIO_V3.md">
    <img src="https://img.shields.io/badge/Technical%20Documentation-v3.0-2563EB?style=flat-square&logo=markdown&logoColor=white" alt="Technical documentation" />
  </a>
  <a href="./proposta/DOCUMENTACAO_SMART_WOOD_STUDIO_V3.pdf">
    <img src="https://img.shields.io/badge/Read-PDF-F2CC59?style=flat-square&logo=adobeacrobatreader&logoColor=17243B" alt="Read PDF" />
  </a>
</div>

---

## Português

## Visão geral

O **Smart Wood Studio** é uma plataforma web para importar, visualizar, organizar, ajustar e preparar modelos 2D e 3D.

O projeto tem origem no **Smart Wood**, um trabalho colaborativo desenvolvido em 2023 por Akira e Ana Luísa como projeto de conclusão do curso técnico em Informática no **UFCIMG**. A versão original tinha como foco o planejamento de corte de chapas de madeira a partir de moldes retangulares. A experiência e os aprendizados desse projeto deram origem à proposta de evolução apresentada aqui.

O **Smart Wood Studio** amplia essa ideia para além da marcenaria: em vez de se limitar ao corte de chapas, busca atender também makers, impressão 3D e confecção, conectando arquivos e modelos produzidos em diferentes ferramentas. Trata-se de uma nova etapa do projeto, com escopo, arquitetura e desenvolvimento próprios, preservando o reconhecimento da origem colaborativa do Smart Wood original.

Em vez de tentar substituir ferramentas CAD ou de modelagem já consolidadas, o projeto busca conectar diferentes formatos e fluxos de trabalho em um único ambiente. A proposta é permitir que o usuário traga modelos criados em outros programas, faça ajustes cotidianos, organize peças e conjuntos, identifique conflitos e prepare geometrias para processos de fabricação.

O projeto é pensado inicialmente para **makers, impressão 3D, confecção e pequenas marcenarias**.

<div align="center">
  <table>
    <tr>
      <td width="50%" valign="top">
        <h3>✏️ Ambiente 2D</h3>
        Visualização vetorial, organização de peças, transformações, medidas, espaçamentos e preparação de layouts.
      </td>
      <td width="50%" valign="top">
        <h3>🧊 Ambiente 3D</h3>
        Visualização de modelos, câmera interativa, transformações simples, organização de objetos e conferência dimensional.
      </td>
    </tr>
    <tr>
      <td width="50%" valign="top">
        <h3>🧩 Organização</h3>
        Projetos, grupos, materiais, quantidades, propriedades e biblioteca de modelos.
      </td>
      <td width="50%" valign="top">
        <h3>📐 Preparação</h3>
        Disposição de peças, regras configuráveis, métricas, detecção de conflitos e otimização geométrica.
      </td>
    </tr>
  </table>
</div>

## Direção do projeto

O Smart Wood Studio **não pretende ser um CAD completo**. Seu editor será intencionalmente mais simples: a prioridade é visualizar, organizar e fazer alterações práticas em modelos já existentes.

- **Importar:** receber arquivos de diferentes ferramentas e identificar o que pode ser interpretado.
- **Normalizar:** converter geometrias compatíveis para um modelo interno comum.
- **Visualizar:** apresentar modelos 2D e 3D com ferramentas adequadas a cada ambiente.
- **Editar:** permitir operações simples, respeitando as capacidades do formato convertido.
- **Preparar:** definir dimensões, distâncias, margens, espessuras, orientações e demais propriedades relevantes.
- **Validar:** detectar arquivos inválidos, geometrias inconsistentes, sobreposições e restrições incompatíveis.
- **Otimizar:** buscar disposições eficientes para áreas de trabalho e mesas, conforme o tipo de geometria.

O arquivo original deve ser preservado. Quando uma conversão não for possível ou não mantiver informações suficientes, o modelo será classificado como parcialmente editável, somente visualizável ou indisponível — sem fingir que a conversão foi bem-sucedida.

## Ambientes e recursos previstos

### Editor 2D

- Importação e visualização de desenhos vetoriais.
- Seleção, movimentação, rotação, espelhamento, redimensionamento e duplicação.
- Organização em grupos e camadas.
- Medidas, cotas, grade e alinhamento.
- Ajuste de propriedades, margens e espaçamentos.
- Edição pontual de contornos quando a geometria convertida permitir.
- Preparação e disposição de peças em chapas, mesas, tecidos ou outras áreas planas.

### Visualizador e editor simples 3D

- Visualização interativa de modelos e conjuntos.
- Controle de câmera, zoom e modos de visualização.
- Movimentação, rotação, escala, espelhamento e duplicação de objetos.
- Organização de componentes, nomes e propriedades.
- Conferência de dimensões, limites e possíveis colisões.
- Organização de objetos em uma mesa de impressão ou volume de trabalho.

A edição 3D inicial será orientada a transformações e organização. Edição avançada de topologia, modelagem paramétrica completa e reconstrução de histórico CAD não fazem parte do escopo inicial.

## Formatos e interoperabilidade

A prioridade é atender formatos utilizados pelos públicos do projeto. A tabela indica **prioridade de implementação**, não suporte já disponível.

| Ambiente | Formato | Prioridade / observação |
|:--|:--|:--|
| 2D | **SVG** | Alta — vetores e formas editáveis. |
| 2D | **DXF** | Alta — desenhos CAD/CAM e intercâmbio técnico. |
| 2D | **PDF** | Média — importar conteúdo vetorial quando disponível; páginas rasterizadas podem ser apenas imagem. |
| Confecção | **DXF-AAMA / DXF-ASTM** | Alta para o fluxo têxtil — exige interpretação das convenções de moldes. |
| Confecção | **PLT / HPGL** | Em avaliação — fluxo de plotters e determinados processos têxteis. |
| 3D | **STL** | Alta — malhas comuns em impressão 3D. |
| 3D | **3MF** | Alta — formato de fabricação 3D com dados adicionais em relação ao STL. |
| 3D | **OBJ** | Alta — intercâmbio de malhas e materiais associados. |
| 3D | **GLB / glTF** | Média — visualização e distribuição de conteúdo 3D. |
| CAD 3D | **STEP** | Futura — depende de integração e validação de kernel CAD. |

### Estados de importação

| Estado | Comportamento |
|:--|:--|
| <img src="https://img.shields.io/badge/Editable-26834A?style=flat-square" alt="Editable" /> | Geometria convertida e validada; operações compatíveis disponíveis. |
| <img src="https://img.shields.io/badge/Partial-CA8A04?style=flat-square" alt="Partial" /> | Modelo utilizável, mas com recursos ou metadados não preservados. |
| <img src="https://img.shields.io/badge/View%20only-2563EB?style=flat-square" alt="View only" /> | Visualização permitida, sem edição geométrica confiável. |
| <img src="https://img.shields.io/badge/Unavailable-B3261E?style=flat-square" alt="Unavailable" /> | Arquivo corrompido, incompatível ou impossível de interpretar com segurança. |

Cada importação deverá produzir um relatório com informações preservadas, limitações, unidades detectadas e eventuais avisos. O arquivo original permanece disponível para recuperação.

## Preparação, validação e otimização

O sistema deverá trabalhar com perfis e propriedades configuráveis, sem presumir um processo de fabricação único.

Entre os parâmetros previstos estão:

- Dimensões da área de trabalho e da peça.
- Margem externa e distância mínima entre peças.
- Folgas funcionais e tolerâncias geométricas.
- Espessura e propriedades do material.
- Rotação, espelhamento e orientação permitidos.
- Sentido do veio da madeira ou do fio do tecido, quando aplicável.
- Áreas proibidas, defeitos e obstáculos.

Os diagnósticos devem apontar o objeto e a região em conflito. Peças com sobreposição, invasão de margem ou outra restrição violada poderão ser destacadas em vermelho, acompanhadas de uma explicação e da regra que não foi respeitada.

O motor 2D será voltado ao *nesting* de geometrias, incluindo contornos irregulares. A organização de modelos em mesas de impressão 3D também será considerada. **Fatiamento por camadas, geração de G-code e controle direto de máquinas são subsistemas diferentes e não fazem parte do primeiro escopo.**

## Arquitetura prevista

A arquitetura será modular e orientada a adaptadores. Os importadores, renderizadores e bibliotecas externas não devem controlar o modelo central do projeto.

```text
src/
├── app/                 # Interface, navegação e estado da aplicação
├── domain/              # Projetos, peças, materiais e conjuntos
├── importers/           # Leitura e conversão de arquivos
├── exporters/           # Exportação para formatos compatíveis
├── geometry/            # Geometrias 2D, malhas e representações 3D
├── editor2d/            # Ferramentas simples de edição vetorial
├── viewer3d/            # Visualização e transformações 3D
├── preparation/         # Perfis, regras e áreas de trabalho
├── nesting2d/           # Disposição e otimização 2D
├── packing3d/           # Organização espacial 3D, em evolução
├── diagnostics/         # Validações, conflitos e relatórios
├── rendering/           # Renderizadores e componentes visuais
├── storage/             # Persistência local e serialização
├── workers/             # Processamento fora da interface
└── infrastructure/      # Configuração e integrações externas

tests/
├── unit/
├── integration/
├── fixtures/
└── benchmarks/
```

### Tecnologias candidatas

| Tecnologia | Responsabilidade prevista |
|:--|:--|
| **JavaScript / TypeScript** | Linguagem e organização dos módulos. |
| **Vite** | Desenvolvimento e build da aplicação web. |
| **SVG** | Renderização e interação com vetores 2D. |
| **Three.js** | Visualização e interação gráfica 3D. |
| **IndexedDB** | Armazenamento local de projetos. |
| **Web Workers** | Importações e cálculos que não devem bloquear a interface. |
| **Vitest** | Testes automatizados. |

A seleção final de bibliotecas e loaders será validada com arquivos reais, testes de conversão e avaliação de desempenho. As tecnologias acima representam a direção técnica atual, não uma declaração de que todos os módulos já foram implementados.

## Armazenamento e privacidade

A experiência básica deverá funcionar sem exigir login. Projetos locais serão armazenados no navegador, com opções de exportação e backup. Recursos online, como sincronização e colaboração, poderão ser adicionados posteriormente.

Arquivos e dados pessoais do usuário não devem ser enviados para serviços externos sem uma ação clara. Segredos, tokens, bancos locais, backups privados e arquivos de projetos pessoais não devem ser versionados no Git.

## Roadmap

| Etapa | Objetivo |
|:--|:--|
| **01 — Fundação** | Estrutura do projeto, qualidade de código, testes e modelo interno versionado. |
| **02 — Importação 2D** | SVG e DXF, normalização, unidades e validação. |
| **03 — Editor 2D** | Visualização, transformações simples, medidas e organização. |
| **04 — Preparação 2D** | Perfis, áreas de trabalho, restrições e diagnósticos. |
| **05 — Nesting 2D** | Disposição de peças, otimização, métricas e validação independente. |
| **06 — Visualização 3D** | Importação de malhas, viewport, transformações e organização. |
| **07 — Interoperabilidade 3D** | 3MF, OBJ, GLB/glTF e avaliação de STEP. |
| **08 — Evolução** | Melhorias por público, novos formatos e serviços online opcionais. |

## Documentação

A documentação técnica detalha escopo, modelo interno, formatos, importação, diagnósticos, arquitetura, testes e roadmap.

- [Especificação técnica — Markdown](./proposta/DOCUMENTACAO_SMART_WOOD_STUDIO_V3.md)
- [Especificação técnica — PDF](./proposta/DOCUMENTACAO_SMART_WOOD_STUDIO_V3.pdf)

## Relação com o Smart Wood original

O Smart Wood Studio é uma evolução conceitual independente. Ele preserva o reconhecimento do trabalho colaborativo de 2023, mas possui escopo, arquitetura e implementação próprios. O projeto original continua sendo uma iniciativa distinta: seu histórico, código e autoria não são substituídos nem alterados por esta nova versão.

## Status do projeto

O projeto está na etapa de definição técnica e preparação da implementação. As funcionalidades descritas representam o escopo planejado; os formatos e recursos serão marcados como disponíveis somente depois de implementados e testados.

---

## English

**Smart Wood Studio** is a web-based platform for importing, viewing, organizing, lightly editing, validating, and preparing 2D and 3D models.

Rather than becoming a full CAD application, it aims to connect files created in different tools through a unified workflow. Users will be able to inspect models, apply practical transformations, organize parts and assemblies, configure workspace constraints, detect conflicts, and prepare efficient layouts.

The initial audiences are **makers, 3D printing users, apparel workflows, and small woodworking shops**.

The project focuses on:

- **File interoperability:** importing and converting supported 2D and 3D formats while preserving the source files.
- **Lightweight editing:** practical transformations and organization instead of full CAD modeling.
- **Validation:** identifying invalid files, overlaps, dimension inconsistencies, and workspace conflicts.
- **Preparation and nesting:** arranging parts according to configurable margins, spacing, orientation, material, and workspace rules.
- **Local-first workflow:** basic local projects without mandatory accounts, with optional online services considered for the future.

The planned stack includes JavaScript/TypeScript, Vite, SVG, Three.js, IndexedDB, Web Workers, and automated tests. Final library choices and format support will be confirmed through implementation and real-file validation.

See the [technical specification in Portuguese](./proposta/DOCUMENTACAO_SMART_WOOD_STUDIO_V3.md) for the complete architecture, compatibility strategy, and development roadmap.

---

<div align="center">
  <strong>BRING YOUR MODELS. ORGANIZE. VALIDATE. PREPARE.</strong>
  <br /><br />
  <a href="https://github.com/Akira-Kim">
    <img src="https://img.shields.io/badge/GitHub-Akira--Kim-17243B?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Akira-Kim" />
  </a>
  <a href="https://akira-kim.github.io/akira-devlog/">
    <img src="https://img.shields.io/badge/Portfolio-Akira%20Devlog-2563EB?style=for-the-badge&logo=githubpages&logoColor=white" alt="Akira Devlog" />
  </a>
  <br /><br />
  <sub>Designed and developed by Akira-Kim · 2026</sub>
</div>
