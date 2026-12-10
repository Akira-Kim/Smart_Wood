# DOCUMENTAÇÃO TÉCNICA — SMART WOOD STUDIO

**Versão 3.0 | 10 de dezembro de 2026**  
**Conceito:** plataforma web de importação, visualização, edição simples, organização e preparação de ativos 2D/3D.

> Esta versão substitui o conceito de CAD próprio. O Smart Wood não pretende ser um modelador CAD completo; trabalha com arquivos externos, preserva os originais e oferece uma representação interna para operações simples e preparação.


## Como ler este documento

As decisões já assumidas pelo direcionamento do produto estão descritas como requisitos. Recomendações técnicas aparecem como propostas de arquitetura. O que ainda depende de testes com arquivos reais está identificado como pendência, não como capacidade já garantida.


## 1. Resumo executivo


### 1.1 Definição do produto

Smart Wood Studio é uma aplicação web para importar, visualizar, organizar, ajustar de forma simples e preparar arquivos de peças e modelos 2D/3D. O produto não pretende ser um sistema CAD completo. Ele recebe modelos produzidos em ferramentas externas, converte apenas o que conseguir interpretar com confiabilidade e oferece um fluxo consistente para revisar, organizar, medir, transformar e posicionar esses modelos.


### 1.2 Proposta de valor

O diferencial é a camada que conecta arquivos e fluxos de trabalho diferentes: importação interoperável, organização de projetos, edição leve, configuração de propriedades, diagnóstico de conflitos e disposição/otimização. O Smart Wood deve reduzir o atrito entre criar um modelo em uma ferramenta especializada e prepará-lo para um próximo passo.


### 1.3 Públicos contemplados

Makers e fabricação digital; usuários de impressão 3D; fábricas e oficinas de confecção; pequenas marcenarias e negócios que trabalham com peças planas. Esses públicos compartilham a necessidade de receber arquivos, compreender suas dimensões, organizar componentes e posicioná-los em uma área de trabalho, mas possuem regras de domínio diferentes.


### 1.4 Regra fundamental

O arquivo original nunca é alterado durante a importação. O Smart Wood mantém uma cópia original e cria, quando possível, uma representação interna normalizada. As alterações feitas no aplicativo incidem sobre essa representação e sobre suas transformações/metadados. Exportar de volta ao formato original só será permitido quando existir conversor de saída testado; caso contrário, o usuário exporta o projeto nativo ou o original preservado.


## 2. Objetivos, limites e não objetivos


### 2.1 Objetivos

Permitir importar arquivos comuns; visualizar conteúdo 2D e 3D; organizar arquivos em projetos e conjuntos; realizar transformações simples; editar propriedades e anotações; configurar uma área de trabalho e parâmetros; identificar arquivos inválidos e conflitos; executar disposição manual, automática ou híbrida; e gerar um relatório/exportação compatível.


### 2.2 Não objetivos

Construir um CAD paramétrico completo; substituir Fusion, SolidWorks, AutoCAD, Blender ou softwares profissionais de modelagem de vestuário; oferecer escultura ou edição livre de malhas; reconstruir automaticamente históricos paramétricos de arquivos CAD; simular todos os processos de fabricação; gerar G-code universal; nem implementar um fatiador completo de impressão 3D no primeiro produto.


### 2.3 Limite entre visualizar e editar

Visualizar significa renderizar o conteúdo sem alterar sua geometria. Edição simples significa transformar o objeto, alterar propriedades, agrupar, duplicar, ocultar, medir e adicionar marcações. Editar a topologia ou reconstruir a geometria interna é uma capacidade distinta, fora do escopo inicial. O aplicativo deve indicar o nível de edição disponível para cada ativo importado.


### 2.4 Saída responsável

Um layout ou arranjo visual não equivale automaticamente a instrução segura de máquina. O Smart Wood entrega uma preparação geométrica e um conjunto de métricas. Qualquer pós-processador de máquina, sequenciamento de ferramentas, compensação específica ou instrução de fabricação deve ser tratado como integração independente, com especificação e validação próprias.


## 3. Fluxos de trabalho e áreas de uso


### 3.1 Fluxo geral

Criar ou abrir projeto; importar um ou mais arquivos; revisar o relatório de importação; escolher se cada arquivo será editável, somente visualização ou indisponível; organizar os objetos; configurar propriedades e área de trabalho; executar ajustes e disposição; revisar avisos; validar o resultado; salvar o projeto e exportar o que for suportado.


### 3.2 Makers e fabricação digital

Organizar peças, placas, modelos e componentes. O usuário pode trabalhar com desenhos vetoriais 2D, modelos 3D e áreas de trabalho configuráveis, sem que o aplicativo precise conhecer uma marca específica de máquina.


### 3.3 Impressão 3D

Importar malhas ou pacotes de modelos, visualizar, medir, orientar, duplicar e posicionar objetos sobre uma mesa virtual com dimensões e altura máximas definidas. O produto pode verificar limites e colisões em nível compatível com o algoritmo implementado. Não realiza slicing por camadas, geração de suportes nem produção de G-code no escopo inicial.


### 3.4 Confecção

Importar moldes 2D, organizar tamanhos, quantidades, etiquetas, fio do tecido, piques e linhas internas quando o formato os representar. Criar uma área de tecido/mesa e configurar sentido, margens, distância e restrições. O suporte a convenções de intercâmbio têxtil deve ser validado com arquivos reais de sistemas usados pelo público.


### 3.5 Pequenas marcenarias

Importar desenhos de peças, definir materiais e espessuras, organizar chapas, margens e zonas de defeitos, ajustar espaçamentos e visualizar o arranjo. O sistema não presume uma serra ou fresa específica: o usuário configura os parâmetros relevantes ao seu fluxo.


## 4. Experiência e interface


### 4.1 Estrutura principal

A aplicação terá uma biblioteca de projetos/arquivos, um espaço de trabalho principal, um painel de propriedades, um painel de camadas/objetos, um painel de diagnósticos e uma barra de ferramentas contextual. O editor 2D e o visualizador 3D podem ser abertos conforme o tipo de ativo ou área de trabalho.


### 4.2 Biblioteca e projetos

Exibir miniatura, nome, tipo, tamanho, data de importação, estado de conversão e avisos. Permitir pesquisa, filtros, agrupamento por projeto, material, formato e estado. Não confundir um arquivo original com uma instância de objeto usada em um layout: o mesmo arquivo pode originar várias instâncias.


### 4.3 Seleção e feedback

A seleção deve ser consistente entre viewport e lista de objetos. Selecionar um conflito no painel deve destacar o objeto, a região e os objetos relacionados. Avisos críticos devem aparecer em contexto e permanecer disponíveis no painel, mesmo após o fechamento do popup.


### 4.4 Responsividade

A aplicação deve preservar a interação básica em telas menores, mas operações de edição detalhada e preparação de layouts devem priorizar desktop/tablet com área útil suficiente. O modo móvel pode privilegiar consulta, navegação e visualização.


## 5. Editor 2D leve


### 5.1 Objetivo

Oferecer um ambiente vetorial simples para visualizar e preparar desenhos 2D importados, sem transformar o produto em CAD. A representação interna deve privilegiar contornos, regiões, unidades e transformações necessárias ao layout.


### 5.2 Operações iniciais

Selecionar; mover; rotacionar; redimensionar com controle de proporção; espelhar quando permitido; duplicar; alinhar; agrupar/desagrupar; bloquear/ocultar; ordenar em camadas; nomear; atribuir cor; medir; adicionar texto, cota, linha de referência e marcação; definir quantidade, material, espessura e restrições de orientação.


### 5.3 Edição de geometria

No MVP, não oferecer edição arbitrária de nós e curvas. Permitir apenas pequenas operações sobre primitivas próprias e transformações sobre geometria importada. A edição de pontos de contorno, reparo de curvas e operações booleanas podem ser avaliadas após o núcleo de importação e validação estar estável.


### 5.4 Elementos 2D suportados internamente

Linhas, polilinhas, círculos, arcos, retângulos, polígonos, caminhos, regiões fechadas, contornos internos e múltiplas regiões. Curvas podem permanecer como curvas ou ser aproximadas por segmentos para cálculos, com tolerância explícita. Não assumir que todo objeto visual é um contorno de fabricação válido.


### 5.5 SVG

SVG pode conter caminhos, curvas, grupos, camadas, texto, filtros, imagens rasterizadas, fontes, scripts e referências externas. O importador deve mapear os elementos suportados e classificar recursos não interpretados. O SVG importado nunca deve ser injetado diretamente na página sem sanitização.


## 6. Visualizador e editor 3D leve


### 6.1 Objetivo

Fornecer visualização 3D, organização de cena e transformações de objetos. O Smart Wood não cria um kernel CAD nem oferece modelagem paramétrica completa. O arquivo importado é interpretado como malha, cena ou conjunto de objetos conforme o formato e o parser.


### 6.2 Operações iniciais

Orbitar câmera; pan; zoom; alternar perspectiva/ortográfica; ajustar vista; selecionar; mover; rotacionar; redimensionar; espelhar com validação de orientação; duplicar; agrupar; ocultar/mostrar; bloquear; isolar seleção; alterar cor de visualização; nomear; medir bounding box; exibir eixos, grade e dimensões.


### 6.3 Inspeção

Exibir dimensões X/Y/Z, centro, orientação, escala, quantidade de triângulos, materiais/texturas quando lidos e alertas de malha quando detectáveis. As dimensões devem ser apresentadas com unidade e origem: unidade declarada no arquivo, inferida ou definida pelo usuário.


### 6.4 Limites

Não oferecer escultura, remodelagem de vértices, retopologia, reconstrução de superfícies NURBS, histórico de features CAD, modelagem paramétrica avançada, análise estrutural ou simulação física no MVP. Não prometer reparar qualquer malha automaticamente.


### 6.5 Impressão 3D

O modo de mesa de impressão organiza objetos no plano e no volume permitido, respeitando dimensões máximas e afastamentos definidos. O sistema pode detectar colisões por caixas envolventes no primeiro ciclo e evoluir para testes geométricos de malha. Isso não determina a viabilidade de impressão, aderência, suportes, retração, temperatura ou fatiamento.


## 7. Formatos de arquivo e níveis de suporte


### 7.1 Política

Suporte a um formato significa declarar claramente quais recursos são lidos, quais são editáveis, quais são exportáveis e quais são perdidos. A extensão do arquivo não comprova que seu conteúdo seja válido. A matriz abaixo é uma priorização inicial, sujeita à validação com amostras reais.


### 7.2 Matriz de formatos

A matriz detalhada de suporte aparece na tabela a seguir. Os níveis significam: prioridade alta para protótipo inicial; média para fase posterior; futura para avaliar; visualização para abrir sem prometer conversão geométrica editável; experimental quando o suporte depende de convenções ou parsers ainda não homologados.


| Domínio | Formato | Prioridade | Escopo inicial / ressalva |
| --- | --- | --- | --- |
| 2D | SVG | Alta | Vetores e caminhos suportados; sanitização; recursos complexos podem ser ignorados. |
| 2D | DXF | Alta | Entidades 2D comuns e camadas; cobertura depende do parser e da versão. |
| 2D | PDF | Visualização | PDF.js para consulta; extração vetorial apenas em casos testados. Raster não vira contorno automaticamente. |
| Confecção | DXF-AAMA / DXF-ASTM | Alta, após testes | Preservar piques, fio, linhas internas e regras apenas quando representadas e reconhecidas. |
| Confecção | PLT / HPGL | Futura | Validar amostras e semântica de plotagem antes de prometer edição. |
| 3D | STL | Alta | Malha para visualização e transformações; unidade pode exigir confirmação. |
| 3D | 3MF | Alta | Pacote de fabricação 3D; testar recursos/metadata suportados pelo loader. |
| 3D | OBJ + MTL | Alta | Malha e materiais auxiliares; arquivos dependentes podem faltar. |
| 3D | GLB / glTF | Alta | Visualização de cenas, hierarquia, materiais e texturas suportados. |
| 3D CAD | STEP / IGES | Futura | Fora do MVP; exige kernel/integração CAD, não apenas visualizador de malha. |
| Outros | AI / EPS / CDR / FBX / PLY / USD | A avaliar | Somente após demanda, auditoria de licença e testes de compatibilidade. |


### 7.3 2D - SVG

Prioridade alta. Importar formas e caminhos suportados, grupos, transformações, unidades/viewBox quando disponíveis. Texto e fontes podem ser convertidos em marcação ou permanecer como texto visual, dependendo da fonte. Filtros, scripts, animações, links externos e recursos complexos podem ser removidos ou não suportados.


### 7.4 2D - DXF

Prioridade alta, mas com escopo controlado por entidades. Começar com linhas, arcos, círculos, polilinhas, textos simples, blocos e camadas conforme parser validado. Entidades não suportadas devem constar no relatório. Bibliotecas como dxf-parser são candidatas, não uma garantia de cobertura total: a própria documentação lista entidades 2D comuns e limitações para sólidos e outros objetos menos frequentes.


### 7.5 PDF

Usar primeiro para visualização e referência. A extração de vetores pode ser oferecida apenas quando a estrutura do PDF permitir e depois de uma etapa de inspeção; PDFs com páginas digitalizadas são imagens, não peças vetoriais. A escala não deve ser inferida sem referência verificável. PDF.js é uma opção de visualização, mas não deve ser tratado como conversor universal para geometria editável.


### 7.6 Confecção

Avaliar DXF-AAMA/D6673 e DXF-ASTM conforme os sistemas dos usuários. O padrão ASTM D6673 trata do intercâmbio de peças planas e tabelas de regras de graduação associadas, mas não transfere instruções numéricas de corte, plotagem, marcador completo ou espalhamento. Portanto, o aplicativo precisa validar as informações efetivamente presentes no arquivo.


### 7.7 3D - STL

Prioridade alta. Importar malha para visualização e transformações. A unidade pode não estar embutida de modo confiável; oferecer confirmação de escala/unidade quando necessário. O arquivo não guarda necessariamente hierarquia, materiais e informação paramétrica.


### 7.8 3D - 3MF

Prioridade alta. Formato de fabricação 3D mais rico que uma malha simples, capaz de representar um ou mais modelos e propriedades adicionais. Ler apenas os recursos realmente implementados pelo parser escolhido. O 3MF é um padrão internacional ISO/IEC 25422:2025; isso não significa que toda extensão seja automaticamente suportada pelo aplicativo.


### 7.9 3D - OBJ

Prioridade alta. Importar geometria e, quando disponíveis e associados, materiais e arquivos auxiliares. Arquivos OBJ podem depender de arquivos MTL e texturas; o importador precisa resolver referências relativas e avisar quando recursos estiverem ausentes.


### 7.10 GLB/glTF

Prioridade alta para visualização de cenas e ativos 3D. Preservar hierarquia, materiais e texturas suportadas pelo loader. Recursos avançados, extensões e animações devem ser identificados e testados conforme a versão de loader utilizada.


### 7.11 Formatos posteriores

STEP/IGES ficam fora do MVP porque exigem interpretação CAD sólida, não apenas renderização de malha. FBX, PLY, AMF, USD e outros formatos podem ser avaliados após demanda real. AI, EPS, CDR, PLT/HPGL e outros formatos de nicho devem entrar por adaptadores e testes específicos.


### 7.12 Exportação

A exportação deve ser limitada aos formatos que o projeto consegue gerar e validar. Sempre oferecer exportação do projeto nativo. Exportar STL/OBJ/GLB/3MF ou SVG/DXF só quando houver conversor testado. Não prometer ida e volta perfeita entre formatos com capacidades diferentes.


![Fluxo de importação](diagramas_smart_wood_v3/pipeline_importacao.png)


## 8. Modelo interno e preservação de origem


### 8.1 Entidades principais

Project; SourceAsset; ImportedRepresentation; ObjectInstance; Workspace; Layout; Material; Profile; Constraint; Diagnostic; ExportJob. SourceAsset representa o arquivo original. ImportedRepresentation armazena a geometria normalizada e o relatório de conversão. ObjectInstance representa uma ocorrência da representação no projeto, com transformação e propriedades independentes.


### 8.2 Separação entre fonte e instância

Um mesmo ativo pode ser usado várias vezes com escala/rotação/posição diferentes. Alterar uma instância não deve alterar automaticamente o arquivo-fonte nem as demais instâncias. Quando necessário, oferecer ação explícita para atualizar todas as instâncias a partir de uma fonte revisada.


### 8.3 Metadados

Guardar nome original, nome interno, extensão, MIME detectado, tamanho, hash/checksum, unidade, escala, data de importação, parser/conversor, versão do conversor, estado, avisos, recursos ignorados e relação com o arquivo original.


### 8.4 Representação 2D

Manter entidades vetoriais e caminhos em um modelo interno com coordenadas e unidade definidas. Regiões usadas no nesting precisam ter contorno externo e, quando aplicável, furos. Caminhos abertos, textos e linhas de marcação não podem ser automaticamente confundidos com contornos fechados de peça.


### 8.5 Representação 3D

Manter cena/hierarquia e geometria de malha conforme o parser. Armazenar matriz de transformação por instância. A representação interna pode usar estruturas compatíveis com Three.js, mas o domínio não deve depender diretamente de classes do renderer.


### 8.6 Edição não destrutiva

Guardar operações simples como transformações, propriedades, visibilidade, agrupamentos, anotações e alterações de layout separadas da fonte. Na exportação, decidir se o formato final pode incorporar essas alterações. Se não puder, explicar que elas continuam preservadas no projeto .swproj.


## 9. Formato nativo de projeto


### 9.1 Extensão proposta

Adotar .swproj como pacote de projeto. Recomenda-se um contêiner ZIP com manifesto JSON versionado, arquivos originais, representações normalizadas quando úteis, miniaturas e metadados. Essa estrutura permite que o projeto seja transferido e reaberto sem depender exclusivamente do IndexedDB do navegador.


### 9.2 Conteúdo sugerido

manifest.json; assets/originals/; assets/normalized/; previews/; layouts/; reports/; optional/metadata/. O manifesto registra versão do esquema, versão do aplicativo, unidades, objetos, arquivos, checksums, conversores e referências entre elementos.


### 9.3 Compatibilidade futura

Cada versão do esquema deve ter número próprio. Carregar projeto antigo deve executar migrações determinísticas. Se a migração não puder ser concluída, preservar o pacote original, gerar diagnóstico e evitar sobrescrever a única cópia.


### 9.4 Persistência local

Usar IndexedDB para autosave e dados estruturados locais. O projeto .swproj é a unidade de backup/importação/exportação. localStorage deve ficar restrito a preferências pequenas. A persistência do navegador não substitui cópia de segurança explícita.


## 10. Áreas de trabalho, perfis e propriedades


### 10.1 Conceito

Uma área de trabalho descreve o espaço no qual os objetos serão organizados: chapa, tecido, mesa, rolo, mesa de impressão ou envelope volumétrico. Cada área possui dimensões, unidade, margens, zonas proibidas, espessura/capacidade quando aplicável e conjunto de parâmetros.


### 10.2 Parâmetros configuráveis

Distância entre peças; margem de borda; folga funcional; espessura; altura máxima; largura/comprimento; rotação permitida; espelhamento; orientação preferencial; sentido do fio/veio; zonas reservadas; tolerância numérica; quantidade e propriedades do material. O usuário poderá ajustar parâmetros no perfil, na área ou em uma instância, respeitando precedência visível.


### 10.3 Não misturar distâncias

Separar margem da área, espaçamento entre objetos, folga de montagem, tolerância geométrica e eventual compensação de ferramenta/kerf. O produto não presume que todos esses termos tenham o mesmo valor. Parâmetros de máquina são opcionais e não geram instrução de máquina por si sós.


### 10.4 Perfis iniciais

Perfil genérico de placa; perfil de tecido/rolo; perfil de mesa de impressão 3D; perfil genérico de área de trabalho. Valores padrão iniciais precisam ser explícitos e editáveis. O software deve registrar quais valores foram usados em cada cálculo.


### 10.5 Zonas proibidas e defeitos

Representar nós, rachaduras, bordas danificadas, áreas reservadas ou obstáculos por regiões proibidas. No primeiro MVP, zonas podem ser retângulos, polígonos ou contornos importados. O motor deve rejeitar posições que invadam tais regiões quando a regra estiver ativada.


## 11. Diagnósticos, arquivos inválidos e conflitos


### 11.1 Estados de arquivo

Aceito e validado; aceito com avisos; convertido parcialmente; somente visualização; indisponível; rejeitado. Arquivo corrompido ou geometria não confiável não deve entrar na preparação automática. Preservar o original quando possível e explicar o motivo.


### 11.2 Conflitos geométricos

Detectar peça fora da área; invasão de margem; sobreposição; distância menor que a exigida; colisão com zona proibida; escala/unidade duvidosa; peça com dimensão incompatível; orientação proibida; espessura incompatível; geometria aberta/ inválida; e restrições impossíveis de satisfazer ao mesmo tempo.


### 11.3 Feedback visual

Peças e regiões conflitantes aparecem destacadas em vermelho. O usuário pode selecionar o aviso para centralizar a câmera/viewport, realçar os objetos afetados e sombrear a área exata do conflito. A cor não deve ser a única informação: o sistema inclui ícone, texto, severidade e identificação dos objetos.


### 11.4 Popup e painel persistente

Avisos importantes podem abrir um popup contextual, mas todos os diagnósticos permanecem numa lista. Fechar popup não apaga o problema. Cada mensagem inclui regra violada, objeto(s), medida encontrada, parâmetro exigido, posição aproximada e sugestão de correção.


### 11.5 Severidade

Bloqueante: impede aceitar/exportar o layout como válido. Atenção: permite prosseguir mediante confirmação, deixando registro. Informativo: apenas explica ou sugere. Arquivos corrompidos sem conversão válida são sempre indisponíveis para edição geométrica.


### 11.6 Impossibilidade vs limite da busca

O software só afirma que uma disposição é matematicamente impossível quando tiver prova adequada. Caso a heurística não encontre um arranjo, usar mensagem como “nenhuma disposição válida foi encontrada com os parâmetros e limite de busca atuais”. Isso evita declarar impossível um caso que outro algoritmo poderia resolver.


![Diagnóstico visual de conflito](diagramas_smart_wood_v3/diagnostico_conflito.png)


## 12. Motor de disposição e otimização


### 12.1 Dois cenários

Nesting 2D e arranjo 3D são problemas diferentes. O código pode compartilhar conceitos de regras, pontuação, validação e relatório, mas não deve fingir que uma heurística 2D serve diretamente para posicionar volumes 3D.


### 12.2 Nesting 2D

Etapas: validar geometria; normalizar unidades; obter contornos de peça; aplicar orientações permitidas; preparar margens/espaçamentos; gerar posições candidatas; filtrar por limites e bounding boxes; testar interseção geométrica mais precisa; pontuar; melhorar por busca local; validar independentemente; gerar métricas.


### 12.3 Heurísticas iniciais

Usar baseline Bottom-Left ou Bottom-Left Fill para peças irregulares, com heurísticas simples de ordenação por área e dimensões. Manter baseline retangular para comparação. Avançar para No-Fit Polygon, soma de Minkowski e busca local quando houver corpus de testes e necessidade comprovada. Não adotar otimização evolutiva antes de medir a qualidade de heurísticas menores.


### 12.4 Arranjo 3D

O primeiro caso 3D é posicionamento de objetos numa mesa/volume de trabalho, com transformações e limites. Começar com bounding boxes e restrições de orientação. Colisão entre malhas pode entrar depois, pois exige mais memória e processamento. Não chamar isso de slicer nem de packing 3D universal.


### 12.5 Objetivos configuráveis

Minimizar número de áreas/chapa; maximizar aproveitamento; reduzir sobras inutilizáveis; respeitar orientação; manter famílias de materiais agrupadas; reduzir tempo de cálculo; reduzir deslocamentos/fragmentação quando essa métrica fizer sentido. Mostrar sempre qual objetivo foi priorizado e as métricas resultantes.


### 12.6 Validador independente

O resultado de um algoritmo deve ser verificado por um validador separado. O validador verifica limites, margens, distâncias, sobreposições, zonas proibidas, orientação, dimensões e unidade. Apenas resultado aprovado pode ser marcado como “válido” no relatório.


### 12.7 Manual, automático e híbrido

Manual: usuário posiciona todos os objetos; validação mostra conflitos. Automático: motor gera um arranjo. Híbrido: motor sugere e o usuário ajusta; cada alteração aciona validação incremental ou sob demanda.


## 13. Arquitetura técnica


### 13.1 Stack sugerida

TypeScript/JavaScript com ES Modules; Vite para build; SVG/Canvas para 2D; Three.js para visualização 3D; IndexedDB para persistência local; Web Workers para parsing e cálculos pesados; Vitest para testes; ESLint e Prettier para padronização. A stack é uma proposta técnica, não uma obrigação irreversível.


### 13.2 Módulos

app/ (rotas e composição); domain/ (projetos, ativos, instâncias, áreas, perfis e diagnósticos); importers/; converters/; exporters/; geometry2d/; scene3d/; editor2d/; viewer3d/; workspace/; nesting2d/; arrangement3d/; diagnostics/; rendering/; storage/; workers/; privacy/; account/; infrastructure/; tests/.


### 13.3 Adaptadores

Definir interfaces como VectorImporter, DxfImporter, PdfPreviewer, MeshImporter, SceneImporter, GeometryNormalizer, LayoutEngine, CollisionValidator e RendererAdapter. O domínio conversa com essas interfaces, não com bibliotecas concretas.


### 13.4 Three.js

Usar Three.js para cena, câmera, controles, renderização, seleção e visualização de malhas. A documentação oficial lista loaders para GLTF, OBJ, STL, ThreeMF, PLY, SVG e outros tipos. Cada loader deve ser testado separadamente; a existência do loader não garante preservação total de todos os recursos daquele formato.


### 13.5 PDF.js

Usar PDF.js como visualizador de PDF. Extração vetorial para edição é um módulo separado e deve ser implementado apenas com validação de fidelidade. Um PDF pode conter imagem digitalizada, texto, vetores ou mistura dos três.


### 13.6 DXF parser

dxf-parser é uma biblioteca candidata para protótipo 2D. A documentação indica suporte a cabeçalho, entidades 2D comuns, camadas, blocos, textos e alguns dados adicionais, com limites explícitos para sólidos 3D e entidades menos comuns. Não congelar dependência até verificar manutenção, licença, cobertura real e corpus de arquivos.


### 13.7 Processamento em workers

Importação, parsing, normalização, otimização e testes geométricos pesados devem ser executados em Web Workers quando possível. A interface precisa permitir progresso, cancelamento e retorno de erros estruturados. Evitar transferir estruturas mutáveis de renderização diretamente para workers.


### 13.8 GitHub Pages e backend

GitHub Pages pode hospedar a aplicação estática, mas não fornece servidor próprio para autenticação, processamento protegido ou cobrança. A edição local deve funcionar sem backend; conta, sincronização e pagamentos ficam para serviços externos futuros.


![Arquitetura modular](diagramas_smart_wood_v3/arquitetura_modular.png)


## 14. Estrutura de pastas proposta


### 14.1 Árvore modular

A estrutura abaixo é uma base. Diretórios podem ser ajustados durante a implementação, mas responsabilidades devem permanecer separadas.


```text
smart-wood-studio/
├── proposta/
│   └── DOCUMENTACAO_SMART_WOOD_STUDIO_V3.md
├── public/
│   └── assets/
├── src/
│   ├── app/
│   ├── domain/
│   │   ├── entities/
│   │   ├── value-objects/
│   │   └── schemas/
│   ├── importers/
│   │   ├── svg/
│   │   ├── dxf/
│   │   ├── pdf/
│   │   └── models3d/
│   ├── converters/
│   ├── exporters/
│   ├── geometry2d/
│   ├── scene3d/
│   ├── editor2d/
│   ├── viewer3d/
│   ├── workspace/
│   ├── nesting2d/
│   ├── arrangement3d/
│   ├── diagnostics/
│   ├── rendering/
│   ├── storage/
│   ├── workers/
│   ├── privacy/
│   ├── account/
│   └── infrastructure/
├── tests/
│   ├── unit/
│   ├── integration/
│   ├── fixtures/
│   └── benchmarks/
├── .github/workflows/
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
└── vite.config.ts
```


**`.gitignore` de partida:**

```gitignore
# Dependencies and build outputs
node_modules/
dist/
.vite/
coverage/
.cache/

# Local environment and credentials
.env
.env.*
!.env.example
*.local
*.local.*
secrets/
credentials/
*.pem
*.key
*.p12
*.pfx

# User projects, exports and local databases
local-data/
user-data/
private-data/
private-projects/
backups/
exports/private/
*.db
*.sqlite
*.sqlite3

# Logs, temporary files and editor caches
*.log
logs/
tmp/
temp/
*.tmp
*.bak
.DS_Store
Thumbs.db
.idea/
.vscode/*
!.vscode/extensions.json

# Python tooling if auxiliary scripts are used
__pycache__/
*.py[cod]
.pytest_cache/
.venv/
venv/
```


### 14.2 Arquivos de infraestrutura

Manter package.json, lockfile, vite.config.ts, tsconfig.json, eslint/prettier, .gitignore, .env.example, README, LICENSE, THIRD_PARTY_NOTICES e workflows em posição clara. Não versionar .env real, tokens, projetos privados, banco local, backups nem dados de usuários.


## 15. Segurança, privacidade e persistência


### 15.1 Local-first

A edição básica não deve exigir cadastro. Projetos e originais importados ficam inicialmente no navegador, em IndexedDB. A aplicação deve informar limites de armazenamento do navegador e oferecer exportação de backup .swproj.


### 15.2 Importação como entrada não confiável

Tratar arquivos como conteúdo não confiável. Limitar tamanho e quantidade; detectar o tipo real; verificar estrutura; restringir referências externas; não executar scripts embutidos; sanitizar SVG; validar arquivos ZIP/3MF contra entradas malformadas ou expansão excessiva; tratar erros do parser sem travar a aplicação.


### 15.3 Privacidade

Não enviar arquivos para servidores sem ação explícita e finalidade clara. Não coletar conteúdo dos projetos para analytics. Analytics e cookies não essenciais devem respeitar consentimento e transparência aplicáveis. Disponibilizar exclusão/exportação de dados e política de retenção quando houver conta.


### 15.4 Higiene do repositório

Ignorar node_modules, dist, .vite, coverage, caches, logs, temporários, .env, chaves, bancos locais, arquivos exportados privados, projetos de usuários e backups. O .gitignore não remove arquivos já rastreados; é necessário removê-los do índice e auditar histórico quando houver dados sensíveis.


## 16. Modelo de negócio em resumo


### 16.1 Gratuito

Abertura do aplicativo, projetos locais, visualização, edição simples e importação/exportação básica podem compor a experiência gratuita, sem conta obrigatória.


### 16.2 Recursos premium futuros

Sincronização na nuvem, compartilhamento, colaboração, histórico de versões, bibliotecas online, processamento avançado e recursos profissionais podem compor planos pagos. A decisão comercial depende de validação com usuários, não é requisito técnico inicial.


### 16.3 Segurança comercial

Não proteger recurso pago apenas escondendo botão no frontend. Operações e dados premium que precisem de proteção devem ser autorizados no backend. O cliente web pode ser inspecionado pelo usuário.


## 17. Testes e critérios de aceitação


### 17.1 Corpus de arquivos

Criar um conjunto versionado de arquivos reais, autorizados e anonimizados dos quatro públicos, além de arquivos sintéticos de teste. Incluir arquivos corretos, malformados, incompletos, com unidades ambíguas, entidades não suportadas e tamanhos extremos.


### 17.2 Testes por formato

Medir sucesso de abertura; elementos lidos; camadas/objetos preservados; unidade e escala; precisão dimensional; materiais/texturas; avisos; falhas; consumo de memória; tempo de processamento; resultado exportado; e diferenças visíveis entre original e conversão.


### 17.3 Testes geométricos

Cobrir contornos abertos/fechados, furos, concavidades, múltiplas regiões, curvas aproximadas, escalas, rotação, espelhamento, margens, distâncias, sobreposição e zonas proibidas.


### 17.4 Testes de diagnóstico

Cobrir arquivo corrompido; geometria inválida; peça maior que área; dimensões incongruentes; soma de larguras incompatível; distância não respeitada; sobreposição; invasão de margem; colisão com defeito; unidade duvidosa; textura ausente; referência externa; e recurso não suportado.


### 17.5 Critérios do MVP

Importar e preservar arquivo original; visualizar SVG/DXF suportados em 2D; visualizar STL/3MF/OBJ/GLB suportados em 3D; transformar objetos; organizar projeto; configurar área e propriedades; realizar disposição 2D básica; detectar conflitos prioritários; mostrar diagnóstico visual; salvar e reabrir .swproj; exportar apenas formatos homologados.


### 17.6 Critério de qualidade

Nenhum arquivo deve ser considerado convertido com sucesso sem testes de unidade/escala e validação geométrica compatível com sua classe. Nenhum layout deve ser marcado como válido sem passar pelo validador independente.


## 18. Roadmap revisado


### Fase 0 — Fundação

Higiene do repositório, Vite/TypeScript, lint, testes, CI, estrutura de projeto, .swproj e persistência local mínima.


### Fase 1 — Importação 2D

Importar SVG; protótipo DXF; normalização de unidades; preview; relatório; preservação do original; editor simples de transformações.


### Fase 2 — Organização e área 2D

Projetos, ativos, instâncias, camadas, materiais, perfis, dimensões, margens, distância, zonas proibidas e diagnósticos visuais.


### Fase 3 — Nesting 2D

Heurística baseline, modo manual/automático/híbrido, validador independente, métricas e testes de regressão.


### Fase 4 — Visualização 3D

Three.js, câmera, loaders STL/OBJ/GLB/3MF, inspeção de dimensões, hierarquia, transformações e armazenamento de cenas.


### Fase 5 — Arranjo em mesa 3D

Volume de trabalho, orientação, limites, colisão por bounding boxes, duplicação e organização de objetos. Sem slicing.


### Fase 6 — Formatos e nichos

PDF preview, DXF têxtil conforme amostras, PLT/HPGL, PLY/FBX/STEP sob demanda, conversores de saída e validação ampliada.


### Fase 7 — Conta e nuvem

Somente após comprovar uso: sincronização, compartilhamento, planos, autenticação e backend.


## 19. Decisões tomadas e pendências


### 19.1 Decisões já tomadas pelo direcionamento do produto

Públicos abrangentes: makers, impressão 3D, confecção e pequenas marcenarias. O tipo de máquina/processo não será o centro do produto; parâmetros genéricos serão configuráveis. Não construir CAD completo. Aceitar arquivos externos e limitar conversão ao que puder ser interpretado com sucesso. Arquivos quebrados/corrompidos ficam indisponíveis. Conflitos devem ser destacados em vermelho, com aviso e localização do problema. O editor próprio é leve, voltado a visualização, organização e ajustes simples.


### 19.2 Recomendações adotadas nesta documentação

TypeScript/JavaScript; aplicação web; organização local-first; Three.js como camada de visualização 3D; SVG como formato 2D prioritário; DXF como importador de alta prioridade sujeito a testes; .swproj como pacote nativo; nesting 2D como primeiro motor de otimização; arranjo 3D como etapa posterior.


### 19.3 Pendências antes do congelamento

Definir qual público terá primeiro fluxo de ponta a ponta; coletar arquivos reais de cada público; decidir a lista exata de entidades DXF suportadas; estabelecer limites de tamanho de arquivo; definir a política de unidades ambíguas; selecionar parser DXF após prova de conceito; estabelecer quais formatos terão exportação; definir tolerâncias geométricas padrão; decidir se nesting têxtil ou de chapa será o primeiro perfil 2D.


### 19.4 Questão de prioridade recomendada

Não tentar lançar simultaneamente quatro produtos completos. A arquitetura pode aceitar quatro públicos, mas o primeiro MVP deve validar um fluxo principal e deixar os demais em visualização/importação parcial. Uma boa sequência é concluir o núcleo de ativos e editor simples, depois validar um perfil 2D real e só então expandir o perfil de impressão 3D.


## 20. Referências e documentação externa


### 20.1 Visualização 3D

[Three.js - documentação oficial e loaders](https://threejs.org/docs/) | [Licença MIT do Three.js](https://threejs.org/license/)


### 20.2 Formatos e padrões

[3MF Consortium - especificação](https://3mf.io/spec/) | [ASTM D6673 - intercâmbio de moldes](https://store.astm.org/d6673-04.html) | [W3C SVG](https://www.w3.org/TR/SVG/)


### 20.3 Bibliotecas de importação

[dxf-parser - repositório e entidades suportadas](https://github.com/gdsestimating/dxf-parser) | [Mozilla PDF.js - visualização de PDF e licença Apache-2.0](https://github.com/mozilla/pdf.js)


### 20.4 Navegador e armazenamento

[MDN File API](https://developer.mozilla.org/en-US/docs/Web/API/File_API) | [MDN IndexedDB](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API) | [Documentação GitHub Pages](https://docs.github.com/en/pages)


### 20.5 Observação sobre referências

As referências indicam documentação técnica consultada para orientar esta arquitetura. Licenças, versões, estado de manutenção e cobertura de formato devem ser revisados novamente antes de cada release comercial. A inclusão de uma biblioteca no documento não constitui aprovação automática para uso em produção.
