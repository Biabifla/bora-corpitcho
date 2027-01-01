# Bora, Corpitcho! ✦ v0.1.10

Diário pessoal de bem-estar com identidade visual de academia e cultura pop dos anos 80.
Projeto concebido por Bi, com apoio de IA. Versão de implementação inicial; ainda não homologada.

## Novidades v0.1.10

- 52 alimentos adicionados ao fim da base, preservando índices dos registros, incluindo mix caseiro, pães, sucos e polpas, massas, vegetais, proteínas e laticínios.
- 27 novas ideias com preparo simples, porções de exemplo editáveis e kcal/proteína estimadas. O botão de sugestão apenas prepara o formulário, não salva automaticamente.
- 6 ideias de movimento de 10–20 minutos e 51 modalidades específicas organizadas por categoria. Cálculo MET por peso e minutos inclui prévia no formulário; seleção requer atividade correspondente. Não é uma prescrição nem comparação de mérito por calorias.
- Fontes: [TACO](https://nepa.unicamp.br/wp-content/uploads/sites/27/2023/10/taco_4_edicao_ampliada_e_revisada.pdf), [rótulo de aveia](https://www.estacaodosgraos.com.br/graos/integrais-e-naturais/farinha-de-aveia-aveia-farinha.html), [rótulo de soja](https://www.estacaodosgraos.com.br/graos/integrais-e-naturais/extrato-de-soja-leite.html), [rótulo de amendoim](https://www.estacaodosgraos.com.br/graos/integrais-e-naturais/amendoim-s-pele-s-sal.html), [Compendium caminhada](https://pacompendium.com/walking/) e [condicionamento](https://pacompendium.com/conditioning-exercise/), [corrida](https://pacompendium.com/running/), [esportes](https://pacompendium.com/sports/), [água](https://pacompendium.com/water-activities/), [bicicleta](https://pacompendium.com/bicycling/), [inverno](https://pacompendium.com/winter-activities/) e [dança](https://pacompendium.com/dancing/). Chia: USDA SR28, item 12006. Outros valores: TBCA conforme códigos registrados na base. Rótulos divergentes entram como estimativa genérica ou valor opcional. Linhaça integral moída: aproximação TACO da semente inteira, pois o anúncio do produto tem porção incoerente. Mix seco calculado por peso dos componentes (40/40/10/10); valores aproximados, ajustar pelos rótulos recebidos.
- Chave do armazenamento e formato de backup inalterados; cache PWA atualizado. Testes de lógica existentes e novos passaram; revisão no celular físico ainda necessária.

## Novidades v0.1.9

- Evolução de água e alimentação nas últimas quatro semanas, usando médias dos dias com dados e um mínimo de quatro dias para mostrar uma barra.
- Dias com refeições sem nenhuma estimativa não entram no denominador de calorias; itens desconhecidos são indicados. Dados aproximados são sinalizados, e a semana atual aparece como em andamento.
- Marcação opcional de registro aproximado nos formulários, preservada ao editar, exportar e importar dados; registros antigos seguem sem marcação.
- Teste visual e de atualização no celular ainda necessário. Não há sincronização automática ou backup na nuvem.

## Novidades v0.1.8

- Som retrô ligado por padrão para novos perfis; a preferência existente continua preservada.
- Gráfico diário com faixas horárias explícitas, sem destaque indevido em todas as barras, e textos simplificados.
- Seletor de intervalo de lembrete com opções visíveis para celular. Lembretes dependem do app aberto e podem atrasar em segundo plano.
- Revisão visual no aparelho ainda necessária. Dados continuam no mesmo armazenamento local.

## Novidades v0.1.7

- Validação compartilhada nos formulários de entrada, perfil, água, alimentação, treino e sono. Campos obrigatórios explicitamente assinalados; mensagens próximas ao campo, contorno de erro, aria-invalid, descrição acessível e foco no primeiro erro. Campos opcionais continuam opcionais. Erros de registro geral (limite, conflito de edição) permanecem junto da ação.
- Erros de pesquisa de alimento apontam para a busca quando ainda falta selecionar um resultado ou usar o termo personalizado. Não salva ignorando uma busca não resolvida. Ao corrigir o campo, o indicador de erro sai; campos em detalhes são abertos quando precisam de atenção.
- Busca normalizada por acentos e termos, com prioridade para nomes correspondentes, depois prefixos e sinônimos/ingredientes de receitas. Opção explícita de usar o termo digitado como alimento personalizado; não inventa valores nutricionais.
- Três novos itens, adicionados ao fim da base para preservar os índices: cebola branca crua (TBCA BRC0018B), cebola roxa crua (TBCA BRC1207B) e cebolinha crua (TACO, item 108). 122 opções na base total.
- Testes de lógica incluem foco, atributos de erro, recuperação, pesquisa e prevenção de salvar consultas não resolvidas, além da compatibilidade de backup. Testes com DOM simulado: validação visual e comportamento real em celular ainda pendentes.
- Preparado para publicação estática em GitHub Pages com .nojekyll e arquivos privados de backup excluídos via .gitignore. Envie somente os arquivos de código e recursos; nunca envie o backup. Código público no GitHub Free, dados armazenados localmente; não há sincronização com servidor. O projeto usa hospedagem estática; a ativação do GitHub Pages é feita nas configurações do repositório.

## Novidades v0.1.6

- Ao adicionar ou editar um alimento, o formulário fecha e o item aparece com confirmação verde, nome, medida e valor disponível. A refeição somente é registrada ao tocar em Salvar refeição.
- A lista dos outros alimentos fica recolhida; o contador e o total consideram todos os itens, mesmo ocultos. O botão Ver mais alimentos expande ou recolhe a lista, sem perder edição e remoção.
- Adicionar outro alimento abre o editor limpo, rola até a busca e dá foco ao campo. Ao atingir dez alimentos, o botão de adição é ocultado; edição, remoção e salvar continuam disponíveis.
- Ocasião e observação ficam em seção opcional expansível. Sons são opcionais, e a rolagem respeita a redução de movimento.
- Testes automatizados de renderização, alternância, foco, persistência, edição, remoção, desfazer e limite em DOM simulado. Revisão visual e de instalação em dispositivo real ainda pendente.
- Mesma chave de armazenamento e formato de backup; nova versão de cache PWA, sem publicação externa. Exporte antes de trocar de arquivo/endereço.

## Novidades v0.1.5

- **Túnel do Tempo**: resumos por dia, semana (segunda a domingo) e mês de calendário, com quatro cartões de totais registrados e contagem de dias com registros. Toque em um cartão ou no botão Gráfico no banner rosa para alternar os modos. Gráfico diário por faixas de quatro horas, semanal por dia, mensal com rolagem. Toque numa barra para abrir o diário daquela data.
- Valores sem registro ou estimativa ficam como “—”; dias futuros como “·”; zero registrado é diferente de falta de registro. Energia incompleta mostra quantos alimentos não têm estimativa. Água e sono mostram médias apenas dos dias registrados.
- **119 alimentos e preparações** (18 novos), incluindo festas, gelatina, bolo, sorvete, torta, panetone e suplementos de uso opcional. Medidas novas: bolas, pedaços, potinhos, pratinhos e medidores. Pesos de medidas são aproximações editáveis. Valores de receitas e marcas não verificáveis devem ser informados manualmente, se desejado. Valores novos verificáveis: gelatina BRD0003K, bolo BRC1009A, chocolate BRC0046K, pudim BRC0227K, panetone BRC0661A (TBCA).
- Campo de ocasião e nutrientes opcionais da porção. Proteína é estimada pela base quando possível, carboidratos e gorduras são informados manualmente; o painel indica a cobertura. Ao alterar porções de um alimento da base, confira os valores de rótulo novamente.
- Ideias de refeições rápidas, econômicas, para festa e pós-treino: modelos editáveis sem quantidades obrigatórias ou metas; sugestões de movimento e descanso. Whey não é obrigatório; valores conforme rótulo.
- Referência opcional de manutenção de energia no perfil para adultos elegíveis, a partir de idade, sexo da equação, medidas e atividade habitual (DRI 2023). Arredondada, não baseada no IMC, sem déficit, saldo, metas de restrição ou recompensa por comer menos. Não adequada a todas as condições de saúde. Pode permanecer desativada, assim como toda visualização de energia em Mais.
- A mesma chave de armazenamento, formato de backup e índices anteriores de alimentos foram preservados. Dados locais não acompanham automaticamente a troca de endereço, dispositivo ou arquivo. Exporte o backup antes de trocar de versão. A versão PWA está preparada para atualização via cache v0.1.5; não foi publicada nem sincronizada.
- Testes de lógica automatizados, em DOM simulado. Instalação e layout no celular precisam de homologação real.

## Novidades v0.1.4

- Seis ícones vetoriais originais em estilo retrô: café da manhã, almoço, lanche, jantar, ceia e outro. O ícone genérico de alimentação permanece no menu.
- Registros com mais de seis alimentos apresentam **Expandir (+N)** e **Recolher**. Os totais continuam usando todos os ingredientes.
- Novas refeições permitem até dez itens; o contador e as mensagens mostram o limite. Registros mais antigos com mais de dez itens continuam legíveis, editáveis e importáveis, preservando a compatibilidade de dados.
- Botão **← Voltar** mais amplo nas páginas secundárias; o retorno segue a navegação anterior, inclusive ao usar o histórico do navegador.
- Microinterações suaves: avanço/retorno lateral, transição do Túnel do Tempo, abertura do formulário, destaque ao adicionar alimento, feedback de água/treino e expansão. Som de navegação, adição e abertura criado por síntese simples e opcional. O controle de movimento reduzido e a preferência de acessibilidade do sistema são respeitados.
- O catálogo, a chave de armazenamento e os dados anteriores mantêm a compatibilidade. O projeto e os arquivos distribuídos não contêm registros pessoais. Antes de mudar de arquivo ou endereço, exporte um backup JSON da versão anterior e importe se necessário. Não publique seu backup no GitHub.
- Os testes automatizados de lógica, navegação e migração foram executados; a homologação visual em navegador real continua pendente.

## Novidades v0.1.3

- Refeição com vários alimentos individuais, busca por termos simples (com ou sem acentos), variações de preparo, quantidade editável, botões +/−, adição, edição, remoção e desfazer do último item removido.
- Medidas caseiras multiplicáveis: unidades, fatias, colheres, xícaras, conchas, bifes, copos e porções. O peso por medida aparece para alteração; é uma aproximação, não uma prescrição.
- Estimativa por alimento: energia por 100 g × quantidade × peso por medida ÷ 100; valores disponíveis são somados, itens sem valor ficam identificados. Registre a energia do rótulo opcionalmente para preparações ou marcas sem referência.
- Base ampliada a partir da **TACO, 4ª edição (NEPA/Unicamp)** e da **TBCA (USP/FoRC)**, com exemplos de medidas da TBCA e pesos ilustrativos ajustáveis. Receitas, utensílios, parte comestível, marcas e preparo variam; não use estes valores como medição exata. Referências na tela Base de alimentos.
- Em Hoje, cada cartão tem “Ver registros”. É possível editar ou excluir registros e desfazer a alteração mais recente. A tela Refeições detalha porção e energia dos itens salvos.
- Compatibilidade: mesma chave de armazenamento e versão de backup, com leitura e edição de registros antigos de alimento único. Pratos antigos escritos como texto livre não são separados ou calculados automaticamente para evitar estimativas indevidas. Exporte o backup JSON da versão anterior em Mais → Exportar backup JSON, depois importe na nova versão, se necessário. Arquivos locais e sites em endereços diferentes podem usar armazenamentos distintos.
- Testes automatizados com DOM simulado; a validação de aparência e fluxo em navegador real ainda precisa ser feita.

## Correção v0.1.2

- O campo oculto dos registros agora é `recordId`. Em formulários HTML, um controle chamado `id` podia ocultar a propriedade nativa do formulário e impedir o processamento do evento submit.
- O envio é identificado pelo atributo explícito, sem depender de propriedades nomeadas de controles.
- A escolha de um alimento preenche os campos de nome, porção e estimativa, fecha a lista e exibe feedback de seleção.
- As opções de água apresentam destaque no valor selecionado. Erros de validação permanecem visíveis no próprio diálogo.
- Os resultados da busca têm altura suficiente para nome e descrição; os diálogos de registro mantêm cabeçalho e ação de salvar visíveis enquanto se rola o conteúdo.
- A chave de armazenamento e o formato dos registros não mudaram, preservando dados existentes no mesmo endereço de execução.
- Os testes de regressão simulam eventos de clique, envio, edição, erro e seleção com o DOM modelado. A confirmação em navegador real continua pendente.

## Correção v0.1.1

A função global `top()` conflitava com a propriedade nativa `window.top` em navegadores. A implementação agora usa um escopo isolado e um nome sem conflito; a tela de inicialização também exibe uma mensagem se o carregamento falhar. Os dados locais mantêm a mesma chave da versão anterior.

## Abrir e testar

- **Prévia única:** abra o arquivo `Bora_Corpitcho_v0.1.7.html` em um navegador moderno. Todas as imagens, fontes e scripts estão embutidos. A instalação PWA não acontece pela prévia.
- **Projeto completo:** extraia este ZIP. Na pasta onde está o `index.html`, use um servidor HTTP local:
  - Python: `python -m http.server 8000`
  - Abra `http://localhost:8000`
- O código é HTML, CSS e JavaScript, sem dependências de execução ou serviço de terceiros. Fontes e ilustrações são locais.
- Para instalar no celular/desktop, hospede a pasta em HTTPS (por exemplo, GitHub Pages) e use o menu do navegador. A opção de instalação depende do navegador.

## Telas implementadas

- Entrada em três etapas: nome, dados opcionais e avatar (8 opções).
- Hoje: água, alimentação, treino, sono, atalho Túnel do Tempo e registros do dia.
- Refeições: alimento ou prato, medida, quantidade, horário, categoria, estimativa opcional, ideias e base.
- Treinos: modalidade, duração, ritmo percebido (Brisa, Clássico, Pegando fogo), observação e estimativa opcional.
- Sono: horário de dormir e acordar, inclusive noite que atravessa a meia-noite.
- Túnel do Tempo: dia, semana e mês, resumo e gráfico por área, toque num dia para revisar os registros.
- Mais: avatar/perfil, IMC adulto opcional, som, lembretes, movimento reduzido, configurações e backup.
- Editar, excluir com confirmação, desfazer ação, trocar data do diário.

## Identidade visual

- Rosa vibrante #FF1684, turquesa #78EEE9, amarelo #FFE54B, lilás #DEC7FF, creme #FFF9E9 e tinta #181437.
- Hero ilustrado e halftone, títulos itálicos, cartões contornados, navegação inferior de quatro itens.
- Tênis retrô como ícone de instalação, oito avatares incluindo gatinha e estrelinha.
- Sons sintéticos originais Web Audio, sem uso de músicas comerciais. Desligados inicialmente.
- Navegação responsiva mobile-first, rótulos, foco visível, redução de movimento e confirmação para descartar um registro modificado.

## Privacidade e limites

- Os dados são armazenados localmente no navegador, não enviados ao GitHub ou a um servidor. Não há contas, telemetria ou sincronização automática.
- Exportação e importação JSON substituem o conjunto local (com confirmação). Não publique seu backup nem inclua dados pessoais no repositório.
- Lembretes funcionam enquanto o app está aberto, sujeitos à permissão e às limitações do navegador; não prometem execução em segundo plano.
- O manifesto e o service worker preparam instalação e cache offline quando servido via HTTPS ou localhost. O navegador precisa carregar os recursos antes do uso offline.
- Estimativas de energia são opcionais, não são metas, saldos, recomendação de restrição, nem medição clínica. IMC é referência de triagem para adultos de 20 anos ou mais, não mede composição corporal. A referência de água é editável e não vem preenchida como prescrição.
- A base local inclui 122 opções, sem API nutricional e sem sincronização automática. Pratos personalizados podem ser inseridos manualmente.
- Não é um dispositivo médico ou um plano de treino ou dieta.

## Fontes usadas no app

- TACO, 4ª edição (NEPA/Unicamp): https://nepa.unicamp.br/wp-content/uploads/sites/27/2023/10/taco_4_edicao_ampliada_e_revisada.pdf
- Compendium of Physical Activities 2024: https://pacompendium.com/wp-content/uploads/2025/02/1_2024-adult-compendium_1_2024.pdf
- CDC, faixas adultas de IMC: https://www.cdc.gov/bmi/adult-calculator/bmi-categories.html
- TBCA: https://www.tbca.net.br/
- NASEM, DRI for Energy 2023: https://www.ncbi.nlm.nih.gov/books/NBK591034/
- Fontes Nunito e Barlow Condensed, licenças OFL incluídas em assets.

## QA nesta versão

Execute `node tests/logic.test.cjs` para o teste de lógica em ambiente simulado. Ele verifica renderizações e cálculos, registros, persistência simulada, histórico, avatar, IMC e desfazer.
Verificados também: sintaxe JavaScript, estrutura do manifesto e presença de recursos do cache. Um teste adicional reproduz a propriedade global não configurável window.top e verifica a inicialização corrigida. O teste visual em navegador real foi bloqueado pela indisponibilidade do navegador local e política de acesso a arquivos. Portanto a instalação, o offline de verdade, os sons, notificações e o layout em aparelhos reais ainda precisam de homologação.

### Checklist para a Bi

1. Abrir a prévia e criar um perfil fictício.
2. Registrar um copo de água, uma refeição, um treino e uma noite que passa da meia-noite.
3. Editar uma entrada e desfazer; navegar para Refeições, Treinos, Mais e voltar.
4. Ver o Túnel do Tempo; alternar métricas e selecionar um dia.
5. Em Mais, trocar avatar, ouvir sons, ativar redução de movimento, exportar/importar backup.
6. Em uma versão hospedada, validar instalação, abertura offline e lembretes no desktop e no celular.
7. Só depois de aprovar, criar repositório e publicar. Não incluir arquivos de backup pessoais.

### Registro de refeição — ajuste de UX v0.1.10

- O horário registrado sugere automaticamente Café da manhã (05:00–09:59), Lanche (10:00–11:29 / 14:30–17:59), Almoço (11:30–14:29), Jantar (18:00–21:59) ou Ceia (22:00–04:59); são faixas de conveniência, não regras de alimentação. A seleção manual, a categoria de uma receita inserida e a categoria dos registros em edição prevalecem.
- Até três sugestões opcionais de alimentos do catálogo acompanham o momento. A busca completa permanece disponível, sem restrições por horário. Nenhuma sugestão é adicionada nem registrada automaticamente.
- No rodapé fixo, "Adicionar alimento" é a ação mais destacada enquanto o editor está aberto; "Salvar refeição" assume o destaque após confirmar os alimentos. Ações auxiliares e controles de quantidade são visualmente discretos. A ação de salvar ainda permite registrar diretamente um único alimento preenchido.
- Testes de lógica incluem faixas de horário, seleção manual preservada, sugestões do catálogo e mudança da ação principal. O Chromium local não está funcional; homologação do layout real em smartphone permanece pendente.
