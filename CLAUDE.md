# Central de Ajuda do THGestor

Este repositório guarda os **tutoriais passo a passo** (com prints marcados por bolinhas numeradas)
do sistema THGestor, para a Central de Ajuda dos clientes.

- Endereço do sistema: **https://thgestor.thiagoinformatica.com.br** (pedido do dono, 27/11/2026: NÃO usar mais o melhorsistema).
- Para criar/atualizar tutoriais, siga `.claude/agents/tutorial.md` (agente `tutorial`).
- Roteiros: `tutoriais/roteiros/*.js` · Captura: `node tutoriais/capturar.js [id]` · Central: `node tutoriais/gerar-ajuda.js`
- Saída: `ajuda/index.html` + `ajuda/img/<id>/passo-N.png`.
- Prints e vídeos SEMPRE na empresa de demonstração **TH Gestor · Demonstração** (`EMP_DEMOTHGE_STOR01`),
  com **dados fictícios** (padrão do `capturar.js`): nomes, telefones, CPF/CNPJ, e-mails e valores reais viram
  inventados, sem nada borrado (pedido do dono). Nunca use empresa de cliente.
  Exceção autorizada pelo dono: o tutorial **Entrada de NF-e** usa a THIAGO INFORMATICA (`EMP_MT236D4F_KRZBER`), que tem
  notas da SEFAZ (campo `empresa` no roteiro); os emitentes das notas também viram nomes fictícios.

## REGRA PERMANENTE: a Demonstração é uma loja de verdade funcionando (pedido do dono, 20/11/2026)
- Todo vídeo e print é gravado na **TH Gestor · Demonstração** (`EMP_DEMOTHGE_STOR01`). Lá PODE lançar e SALVAR de verdade,
  sempre com dados fictícios (cliente, funcionário, valores inventados): vender, pagar salário, lançar advertência,
  cadastrar, agendar... O vídeo fica completo, mostrando o Salvar e o resultado salvo.
- No roteiro, `gravaDados: true` libera o robô a clicar em Salvar/Lançar/Pagar. O `capturar.js` só aceita isso na
  Demonstração; em qualquer outra empresa (inclusive a THIAGO INFORMATICA da Entrada de NF-e) ele continua só marcando.
- Antes de gravar: se a tela estiver vazia na Demonstração, PRIMEIRO cadastre dados fictícios pra ela parecer uma loja real
  funcionando (ex.: compromissos na Agenda, produtos com grade, vendas, contas). Deixe esses dados lá pros próximos vídeos.
- Nunca use dados reais de cliente e nunca salve nada em empresa de cliente.
- (Pedido do dono, 21/11/2026) Vídeo NÃO é só explicação: faz o passo a passo COMPLETO de verdade na Demonstração,
  digitando cada campo e salvando (ex.: venda no caixa de verdade até o fim, conta a pagar/receber digitada e lançada,
  cadastro preenchido e salvo). Refazer nesse padrão os vídeos que hoje só mostram a tela. Sempre deixar dados
  fictícios na Demonstração para o dono mostrar às pessoas. Nota fiscal de verdade continua proibida (só mostrar).

## REGRA PERMANENTE: vídeos são a alma do negócio (pedido do dono, 27/11/2026)
- Vídeo explicativo, profissional e claro: NADA DE ZOOM (o dono reprovou: "bugou os vídeos"). No clique, FOCO: a tela
  não mexe, o resto escurece de leve e o alvo fica iluminado (borda branca + brilho), com som de clique e ondinha;
  efeitos tonais, fala inteligente batendo com cada clique, carregamento cortado (vídeo curto), TODOS os jeitos de lançar.
- Faz TODOS os lançamentos de verdade, clicando cada passo (vincular, dar entrada, gerar...).
- O que a Demonstração não tem (notas da SEFAZ para Entrada de NF-e, Pix vinculado...), pode fazer na
  **THIAGO INFORMATICA** (`EMP_MT236D4F_KRZBER`, empresa do próprio dono): lança de verdade e DEPOIS DESFAZ
  (estorna a entrada, exclui o lançamento), deixando tudo como estava. Nunca em empresa de cliente.
  Nota fiscal de SAÍDA de verdade (NF-e/NFC-e transmitida em produção) tem valor na Receita e só é cancelada com prazo:
  só transmite com o dono confirmando aquela gravação; sem isso, mostra até o último clique antes de transmitir.
- MUTIRÃO SÓ EM 27/11/2026: o dono pediu regravar todos os vídeos SÓ nesse dia. Quando ele mandar parar, para; nos dias
  seguintes NÃO continua (nem por tarefa agendada nem por pedido de outro agente) até ele pedir de novo.
- ONDE PAROU o mutirão (dono mandou parar em 28/11/2026 ~01h UTC; só continuar quando ELE pedir):
  PRONTOS e publicados (estilo sem zoom): vender-no-pdv, cadastrar-cliente, fazer-orcamento, ordem-de-servico,
  condicional, caixa-sangria-fechamento, trocas-e-devolucoes. Roteiros reescritos e TESTADOS (node tutoriais/testar-roteiro.js <id>)
  esperando gravar: estoque (entrada-manual, cadastrar-produto, grade-de-produtos, ajuste-estoque, etiquetas, perdas-e-consumo,
  lista-a-comprar, balanco, devolucao-fornecedor) e financeiro/funcionários (lista em tutoriais/lote-videos.sh: rodar
  `bash tutoriais/lote-videos.sh <ids>`). Antes de gravar cadastro, renomear na Demonstração o que o teste criou (nome igual
  bloqueia o Cadastrar). Faltam: entrada-nfe (Thiago Informática + estorno), emitir-nota, os só-mostrar e os do Super Admin.
  Os vídeos entrar-no-sistema e esqueci-a-senha no repositório foram gravados no teste (não publicados): regravar.
- LOTE DE ESTOQUE (pedido do dono, 12/12/2026): gravados no estilo sem zoom, publicados no Thiaguinho e na Central, com prints novos: a-comprar-chegou, lista-a-comprar,
  cadastrar-produto, grade-de-produtos, ajuste-estoque, etiquetas, perdas-e-consumo, balanco, devolucao-fornecedor. A Central tem limite de 511 arquivos por versão:
  por isso as capas `.jpg` dos vídeos NÃO vão mais para a página (`gerar-ajuda.js`, vídeo com `preload="metadata"`); as capas continuam em `ajuda/videos-web/` no repositório.
  Para o a-comprar-chegou funcionar, a Demonstração precisa de 2 itens "comprado" na lista A comprar (Fone TWS M25 x10 e Emenda RJ45 x50, fornecedor Distribuidora Exemplo);
  depois de gravar, devolver o Fone para "comprado". Ajuda de dentro do sistema: textos e prints novos aplicados no app (p1/p2/p3/p5/imagens.js, teste = 77 tutoriais), SEM publicar o app.
  Ainda sem vídeo no estilo novo: entrada-nfe, emitir-nota, os só-mostrar e os do Super Admin, os financeiros/funcionários da lista de `tutoriais/lote-videos.sh`.
- PROPAGANDA DO SISTEMA DE PONTO (pedido do dono, 30/11/2026): `promo-ponto-status` (animação em `tutoriais/animacoes/promo-ponto-status.html`,
  falas em `promo-ponto-falas.json`, durações em `promo-ponto-dur.json`). Produto revendido pela Thiago Informática (iDFace da Control iD),
  NÃO é tela do THGestor. Só afirmar o que está no modelo de proposta (`base44/shared/propostaProduto.js`). A frase "Conforme a Portaria
  MTP 671/2021" e a "escala 5x2/qualquer escala" dependem do equipamento/software vendido: o dono confirma antes de postar; se mudar a
  fala, o `falar` só gera de novo a frase alterada.
- PROPAGANDA "O QUE ESTÁ LIBERADO" (pedido do dono, 03/12/2026): `promo-liberado-status` (animação `tutoriais/animacoes/promo-liberado-status.html`, falas em
  `promo-liberado-falas.json`). Prints: `node tutoriais/capturar.js promo-demo promo-fiscal-thiago-b` com `TUTORIAL_ROTEIROS=tutoriais/promo-roteiros`
  `TUTORIAL_SAIDA=tutoriais/.limpo` (roteiros de propaganda ficam FORA de `roteiros/` para não entrar na Central). Thiago Informática só LEITURA
  (nunca venda/nota); a Demonstração faz a venda de R$ 80. Nomes de empresa real NÃO são trocados em tudo (ex.: lista de vendas, contas a pagar com
  funcionários): usar só recortes sem nome. Cliente do plano "fiscalzinho" (segmento fiscal) NÃO vê orçamentos, financeiro nem relatórios (ModuleGuard
  bloqueia): para vender esse pacote, a empresa não pode estar no segmento "Somente fiscal".
- VÍDEOS DE CELULAR (08/12/2026, App do Técnico): `TUTORIAL_CELULAR=1` no `video.js` grava em pé (720x1280, toque, círculo azul) e entrega 1080x1920,
  com abertura em pé (`animacoes/abertura-celular.html`). Roteiro `tutoriais/roteiros/60c-th-tecnico.js` (id `th-tecnico`, grupo "TH Técnico", `celular:true`; entra na Central e na Ajuda do sistema). Gravar:
  `TUTORIAL_CELULAR=1 TUTORIAL_SEM_VINHETA=1 node tutoriais/video.js th-tecnico`; prints: `TUTORIAL_CELULAR=1 node tutoriais/capturar.js th-tecnico`; publicar: `node tutoriais/publicar-video.js th-tecnico`. Ação com `quando: 'palavra'` espera aquela palavra da fala; `assinar` desenha a assinatura; `escolher` aceita `indice`.
  Nomes de funcionários viram nomes de pessoa fixos (`instalarFuncionarios` em `capturar.js`); o mecanismo antigo ignora esses nomes.
  O app do técnico na Demonstração mostra "Todos os técnicos" (o robô é Super Admin); o caso "técnico só vê as dele" precisa de login de técnico.
- Vídeos ligados ao Thiaguinho (manda os vídeos para clientes/grupos) e ao TH Atende: publicar sempre com `publicar-video.js`.

## REGRA PERMANENTE: o sistema mudou → conferir os tutoriais (pedido do dono)

Sempre que o THGestor ganhar módulo novo, tela nova, campo novo ou mudar um botão, **e também ao
começar qualquer sessão neste repositório**, faça a conferência completa. Não espere o dono pedir.

1. Veja o que mudou no app (Base44 id `6a8469ea2eec118b03c63b1e`): checkpoints/conversa desde a
   data em `tutoriais/estado.json` e o código das páginas afetadas (`src/pages`, `Sidebar.jsx`).
2. Login para capturar: gere o link de acesso único (`POST /api/apps/{app_id}/embed-url`, e-mail do
   dono, vale 60 s) e rode com `TUTORIAL_LINK=<embed_url>` e `TUTORIAL_VER_EMPRESA=EMP_DEMOTHGE_STOR01`.
3. `node tutoriais/conferir.js` → lê `tutoriais/relatorio-conferencia.md`:
   - **prints que mudaram** → confira a imagem e troque (`--aplicar`);
   - **passos que quebraram** → ajuste o roteiro (texto do botão/campo mudou) e capture de novo;
   - **telas sem tutorial** → escreva o roteiro novo (siga `.claude/agents/tutorial.md`);
   - **campo novo** numa tela que já tem tutorial → acrescente o passo/explicação no roteiro.
4. Revise a privacidade de todo print novo (nenhum dado de cliente legível).
5. Tutorial NOVO também entra na Ajuda de DENTRO do sistema (Utilitários › Ajuda, `/ajuda`): no app Base44,
   `base44/shared/tutoriaisAjuda/p1..p4.js` (mesmo id do roteiro) + a tela em `rotas.js` (é por ela que o botão "Me ajuda nesta tela" do Thiaguinho acha o vídeo da tela; o "Ajuda desta tela" saiu das páginas)
   + o teste `tests/ajuda-central.test.mjs` (quantidade). O vídeo aparece sozinho no topo do tutorial (id `tut-<id>`)
   e na página Vídeos (`/ajuda?videos=1`). A grade tinha ficado de fora: não esquecer.
   Prints novos também vão para a Ajuda do sistema: `node tutoriais/publicar-imagens-ajuda.js` (sobe só o que mudou)
   e copie `tutoriais/imagens-ajuda.js` para o app em `base44/shared/tutoriaisAjuda/imagens.js`.
6. `node tutoriais/gerar-ajuda.js`, republique a Central no MESMO link
   (https://claude.ai/artifact/MRUQr3ptkgF2jGomadCt3K), atualize `tutoriais/estado.json`, commit e push.

## REGRA PERMANENTE: PACOTE COMPLETO DE UM MÓDULO/TELA NOVA (pedido do dono, 23/12/2026)
Tela nova do sistema só está "com ajuda" quando TUDO abaixo existe (o dono quer que caia na ajuda de forma inteligente, sem ele pedir peça por peça).
Ver quais telas faltam: rotas de `src/App.jsx` (Base44) que não aparecem em `assunto.rotas` / `ir` de nenhum roteiro (script de conferência em `tutoriais/conferir.js`).
Checklist (os 3 primeiros do lote de 23/12: `guardiao-do-caixa`, `trazer-cliente-de-volta`, `loja-online` seguiram isto):
1. **Roteiro** `tutoriais/roteiros/NN-nome.js` (paisagem, ver `.claude/agents/tutorial.md`): copie os textos EXATOS da tela (sonda: `playwright` com a sessão `tutoriais/.sessao.json`, empresa `?empresa=EMP_DEMOTHGE_STOR01`).
   Cada passo leva `texto` (Central e Ajuda do sistema) E `fala` (voz do vídeo, frases curtas de conversa). Último passo termina com "Qualquer dúvida, é só chamar no grupo de suporte."
   `assunto: { chave, acoes, rotas }` é o que liga o vídeo ao Thiaguinho ("Me explica" / "Faz comigo" / "🎬 Ver vídeo"): ponha palavras que o cliente fala e TODAS as rotas da tela.
   Só LEITURA quando o botão manda mensagem, emite nota, salva configuração ou mexe em pedido: o robô só marca e navega (`seguro: true` só para abrir/trocar aba). Dado que escapa (telefone cru, nome real): `borrar: 'css'` no passo e no roteiro. `valoresReais: true` quando os números da tela precisam bater entre si.
2. **Teste**: `node tutoriais/testar-roteiro.js <id>` (todos os passos ✔ antes de gravar).
3. **Prints**: `node tutoriais/capturar.js <id>`; ABRA as imagens e confira privacidade e bolinhas.
4. **Vídeo** (só com o dono pedindo, como agora): `node tutoriais/video.js <id>` → `ajuda/videos/<id>.mp4`; confira; mande ao dono com SendUserFile.
5. **Publicar no Thiaguinho**: `node tutoriais/publicar-video.js <id>` (+ cópia leve `ajuda/videos-web/`).
6. **Ajuda de DENTRO do sistema** (app Base44 `6a8469ea2eec118b03c63b1e`, NÃO publicar o app, o dono publica): texto = `node tutoriais/ajuda-sistema.js <saida.js> <id...>` → vira `base44/shared/tutoriaisAjuda/p8.js` (p8 = lote 23/12; próximos: p9...) e `import` + `TUTORIAIS` em `index.js`;
   cada tela vai em `rotas.js` (`ROTA_TUTORIAL`: é por ela que "Me ajuda nesta tela" do Thiaguinho acha o tutorial e o vídeo); `tests/ajuda-central.test.mjs` (quantidade de tutoriais, 2 linhas); prints: `node tutoriais/gerar-ajuda.js` (gera `ajuda/img-web`) e
   `node tutoriais/publicar-imagens-ajuda.js` e o mapa novo vai no app (`imagens8.js` com só as imagens do lote, importado no `index.js`; ou copie `tutoriais/imagens-ajuda.js` inteiro para `imagens.js`).
   O vídeo aparece sozinho no topo do tutorial (id `tut-<id>`) e em `/ajuda?videos=1` assim que o `publicar-video.js` grava.
7. **Central dos clientes**: `node tutoriais/gerar-ajuda.js` e republicar no MESMO link (limite 256 MB: publicar só os arquivos novos com `files`), `tutoriais/estado.json`, commit e push.
8. Anote aqui (linha curta) o que foi feito e o que ficou faltando.
- Pedido do dono (23/12/2026): "Me explica", "Faz comigo", prints e vídeos devem funcionar para TODA tela, e valer como suporte (resposta pronta no Thiaguinho, sem chamar a equipe).
- Vídeo completo (deitado, voz dele, efeitos) é para as PÁGINAS dos módulos; os curtos de status/propaganda vêm depois, só quando ele pedir.

- LOTE 23/12/2026 (feito): `guardiao-do-caixa`, `trazer-cliente-de-volta`, `loja-online` com roteiro, prints, vídeo completo, Thiaguinho, Ajuda do sistema (`p8.js`, `imagens8.js`, `rotas.js`, teste = 85; app NÃO publicado, o dono publica) e Central gerada (republicar no mesmo link só com os arquivos novos). Falta: vídeo de status do Guardião do Caixa (até 1 min, pedido do dono), `os-retirada` sem vídeo e ~140 rotas do App.jsx sem roteiro (radar de clientes, juntar clientes, cheques, contratos, rastreio de produto, restaurante, petshop, ponto...).
- `capturar.js`: a lista `manter` do roteiro agora também vale para o mecanismo de nomes de funcionários (endereço da loja virava nome de pessoa).
- PROPAGANDAS GUARDADAS: `node tutoriais/guardar-propagandas.js [pasta]` sobe os mp4 de status (fora do git) para os arquivos do sistema e anota o link em `docs/PROPAGANDAS.md` e `tutoriais/propagandas.json`. Rodar sempre que uma propaganda nova ficar pronta.

- LOTE 24/12/2026: `os-retirada` (completo, 67 s) + curtos de UMA pergunta só: `os-retirada-mensagem` (como avisar o cliente) e `os-retirada-varias` (avisar várias de uma vez), ~25 s cada, paisagem; Thiaguinho, Central e Ajuda do sistema (`p9.js`, `imagens9.js`, teste = 88; app NÃO publicado). Curtos = roteiro de 1 passo com `fala` terminando em "Qualquer dúvida..." e `assunto` só daquela pergunta. Na tela de OS os nomes dos clientes NÃO são mascarados: usar `desfocarTudo: true` + `borrar: '.divide-y span.min-w-0'` (e na janela da mensagem `.fixed.inset-0.z-50 b, .fixed.inset-0.z-50 pre`). `capturar.js` agora usa a Demonstração como empresa padrão (antes, sem `TUTORIAL_VER_EMPRESA`, caía na THIAGO INFORMATICA com dados reais). Prints/vídeos de Trazer de volta, Loja online e Guardião foram da Demonstração (conferido).

- A RECEBER × A PAGAR (24/12/2026): `receber-x-pagar` (completo, 88 s) + curtos `receber-x-pagar-semanas` (em que semana aperta) e `receber-x-pagar-semana` (ver por semana), ~27 s; Thiaguinho, Central, Ajuda do sistema (`p10.js`, `imagens10.js`, rota, teste = 91; app NÃO publicado). A página é lenta (espera 25 s): rodar `testar-roteiro`/`capturar`/`video` em segundo plano com `nohup` (limite de 10 min do comando). Valores saem mascarados (quadros e gráfico não batem; ok). Ainda sem tutorial: contratos, cheques e radar de clientes (vazios na Demonstração, cadastrar dados fictícios antes), juntar clientes (mostra clientes reais: só com `borrar`).

- TH PET (24/12/2026, pedido do dono pela sessão IDEIAS THGESTOR): vídeos do TH Pet na demonstração do Pet Shop (`EMP_DEMOPETS_HOP001`, campo `empresa` no roteiro; dono mandou começar PELAS FUNÇÕES MAIS USADAS, não pelo cadastro). Feito (Thiaguinho publicado, só leitura): `pet-lembrete-vacina` (100 s; na demo foram criados 2 PetLembrete de vacina fictícios, Thor V10 e Luna Antirrábica, e as tosas duplicadas canceladas; a tela Lembretes ganhou filtro de período: o roteiro clica em "Tudo"), `pet-hoje-na-loja` (89 s) e `pet-pacotes` (81 s, tipos + pacotes dos clientes, só leitura, `valoresReais: true`; abre o formulário de vender mas não cria) e `pet-agenda` (81 s, aberta pelo PDV: no pet shop Hoje na loja/Agenda/Pets/Pacotes/Receitas/Hotelzinho/Lembretes são botões do PDV, painel PetNoCaixa; PDV demora ~60 s, rodar em segundo plano). A /comercial/agenda genérica já tinha o vídeo `agenda`. A demonstração tinha a OS semeada 3 vezes (cartões repetidos): as 10 duplicatas de 21 e 22/12 foram marcadas `excluida`. Próximos: Agenda, Pacotes (tipos, vender, baixa, renovar), Lembretes/vacina, Hotelzinho, Receitas, Preços por porte, Agendamento online, Antes e depois, IA Pet, Relatórios. Não gravar atestado/termo/comissão do pacote/relatórios novos até irem ao ar. Falta p11/Ajuda do sistema e Central republicada.

- GUARDIÃO DO CAIXA, STATUS (23/12/2026): propaganda `promo-guardiao-status` (44 s, cortes `-parte1/-parte2`; animação `tutoriais/animacoes/promo-guardiao-status.html`, falas/durações `promo-guardiao-falas.json`/`-dur.json`, gravação `tutoriais/gravar-guardiao.js` SÓ LEITURA com o telefone borrado, clipes `tutoriais/montar-guardiao.py`; gerar: `ANIMAR_HQ=1 node tutoriais/animar.js promo-guardiao-status`). mp4 em `ajuda/guardiao-promo/` (fora do git, guardado por `guardar-propagandas.js`).

## Vídeos
- SÓ GRAVAR QUANDO O DONO MANDAR (pedido do dono, 24/11/2026): NÃO gravar vídeo por conta própria (nem fila, nem regravação,
  nem pedido que chega de outro agente/sessão). O dono muda as telas e o vídeo feito antes gasta crédito à toa. Só grava
  quando o próprio dono disser que a tela está finalizada/ok e pedir o vídeo. Roteiro e teste de prints podem ficar prontos.
- VÍDEOS INTERNOS DA EQUIPE (pedido do dono, 20/11/2026): telas do Super Admin (Suporte em grupos, Central de Atendimento...)
  são SÓ para o Super Admin e a equipe da Thiago Informática. Roteiro com `somente_admin: true` e `superAdmin: true`
  (grava fora de empresa, nomes fictícios, `borrar` para desfocar conversas/dados de cliente). Ficam em Super Admin ›
  Suporte › Vídeos da equipe (/admin/videos-equipe) e no Thiaguinho só do Super Admin; NUNCA na Central dos clientes,
  na Ajuda das empresas, no Thiaguinho do cliente nem no WhatsApp de cliente. O dono quer depois vídeos de TODAS as telas
  do Super Admin para a equipe se virar sozinha.
- Regras do dono para TODO vídeo: a voz é SEMPRE a dele: ElevenLabs, voz profissional **"Clone voz profissional"** (id `mbxPtQTaDkexDD8Ysw20`, modelo `eleven_v4`; aprovada; os clones rápidos ficaram robotizados). O botão "Ouvir" do Thiaguinho foi REMOVIDO a pedido do dono (gastava crédito): a voz dele fica só nos vídeos; "BI" se fala "bi-ai"; a logo da
  Thiago Informática NUNCA com fundo branco (logo transparente, só sombra); o passo 1 começa no início e mostra o
  caminho pelo menu (o robô descobre sozinho: grupo › subgrupo › item); voz natural na velocidade normal (1,1x ficou rápido e robotizado; nada de
  filtro forte na voz), pausas curtas e música de fundo baixinha. Grave os vídeos quando nenhuma captura estiver rodando (limite de acessos).
- ÁUDIO SEMPRE BATENDO COM A TELA + CORTAR ESPERA (pedido do dono, 21/11/2026, para TODOS os vídeos): a fala de cada passo
  começa junto com as ações (o que a voz diz acontece na tela na mesma hora); tela demorando para abrir (PDV, recarga,
  limite de acessos) é cortada do vídeo, sem cortar a voz; o vídeo é esticado para o relógio real (a gravação do navegador
  perde quadros). Feito no `video.js` (cortarEspera, fimWall/k). Conferir sempre a sincronia antes de mandar.
- CLIQUE JUNTO COM A PALAVRA (pedido do dono, 23/11/2026): quando a voz diz "clica em Cadastros, Produtos", o clique em
  Cadastros acontece na hora em que ela diz "Cadastros" (nada de clicar primeiro e falar depois). O `video.js` pega o tempo
  de cada palavra pelo alinhamento do ElevenLabs (`alinhar` em `video-voz.js`, cache `-alinha.json`) e espera a palavra para
  clicar no menu e nos botões citados na fala. Salvar que demora: `aguardarFechar: true` (a espera é cortada).
- EFEITOS SONOROS (pedido do dono, 27/11/2026): NADA de efeito que "sopra" (whoosh de ar/ruído). Os arquivos de
  `tutoriais/audio/` transicao, toque, fx-whoosh e fx-riser foram trocados por efeitos musicais (ElevenLabs, sem ar/ruído);
  os antigos ficaram em `tutoriais/audio/antigos/` (não usar). Ao criar efeito novo, descreva "tonal, no whoosh, no wind, no air".
- MÚSICA ANIMADA (teste pedido pelo dono, 27/11/2026, na propaganda promo-adapta-status): música do ElevenLabs Music
  (`audio/musica-empolgante*.mp3`), com `window.DUCK = true` no animar.js (a música abaixa quando a voz fala) e volume final
  nivelado (-14 LUFS). Se o dono aprovar, vira o padrão de todas as propagandas.
- JEITO DE FALAR (aprovado pelo dono, guardado como padrão de TODOS os vídeos): voz profissional `eleven_v4`,
  velocidade 1.0, stability 0.4, similarity 0.8, style 0.25 (`tutoriais/video-voz.js`); frases curtas de conversa,
  como o Thiago explicando para um cliente ("Aqui tem...", "é só...", "pra você"), nada de texto lido de manual.
  Final dos vídeos explicativos: "Qualquer dúvida, é só chamar no grupo de suporte." (NÃO mandar chamar no WhatsApp).
- DOIS FORMATOS (o dono diz qual quer): **explicativo** = deitado, tela de computador 1366x768, como os tutoriais
  (`video.js`); **status** = em pé 1080x1920 para o status do WhatsApp (animação `-status`, cortada em partes de ~40 s).
- Tutorial com narração: `node tutoriais/video.js <id>` → `ajuda/videos/<id>.mp4` (vinheta + passos + voz ElevenLabs).
  A chave do ElevenLabs fica como network secret do ambiente (host `api.elevenlabs.io`, header `xi-api-key`).
- Vinheta e apresentação: `node tutoriais/animar.js vinheta|apresentacao|apresentacao-status` (animações em `tutoriais/animacoes/`).
  A apresentação (fala, cenas e efeitos) foi APROVADA pelo dono: é o padrão. Não mude as falas sem ele pedir.
  `apresentacao-status` é a mesma em pé (1080x1920) para o status do WhatsApp; corte em 2 partes (0-40 s e 40 s-fim)
  porque o status aceita vídeos curtos. Ao mudar uma, mude a outra igual.
- SEMPRE que um vídeo ficar pronto (pedido do dono): mande o arquivo pra ele aqui na conversa E publique sozinho:
  `node tutoriais/publicar-video.js <id>` (sobe mp4/jpg e grava em Super Admin › Vídeos do Thiaguinho, com
  `assunto: {chave, acoes, rotas}` do roteiro) + cópia leve em `ajuda/videos-web/` (ffmpeg 1024 px, crf 30) +
  `node tutoriais/gerar-ajuda.js` e republique a Central (ela só leva `videos-web/`: o limite da página é 256 MB).
  Fila de tudo que falta: `bash tutoriais/gravar-todos.sh` (grava + publica no Thiaguinho; não publica se der erro).
  O Thiaguinho mostra "🎬 Ver vídeo" junto de "Me explica" / "Faz comigo" quando a pergunta é do assunto.
- MANDAR VÍDEO PRO CLIENTE (só quando o dono pedir, com o número que ele der):
  `node tutoriais/enviar-video.js <id> <telefone> ["Nome"]` envia a cópia LEVE do vídeo (`video_leve`, pedido do dono) e pelo WhatsApp do suporte (número do Super Admin)
  o link curto `https://thgestor.thiagoinformatica.com.br/v/<id>` (página pública, abre o vídeo sem login).
  No sistema: Super Admin › Vídeos do Thiaguinho (botão 📲 Enviar, com busca) e o pop-up do vídeo (botão Enviar no WhatsApp, só Super Admin).
  O Thiaguinho do Super Admin também envia: "manda o vídeo da grade para 34 99999-0000" (ou "... pra Maria 34...").
  POR ENQUANTO vai só a mensagem com o link (pedido do dono). A chave "Mandar o arquivo do vídeo junto"
  (Super Admin › Vídeos do Thiaguinho, `SystemSettings.videos_whatsapp_com_arquivo`) liga o vídeo + capa ▶ (`capa_mini`).
- PAINEL DO DONO (18/12/2026): propaganda `promo-painel-dono-status` (animação `tutoriais/animacoes/promo-painel-dono-status.html`, falas `promo-painel-dono-falas.json`, clipes por `tutoriais/montar-dono.py`; tutorial deitado = `app-do-dono`). mp4 em `ajuda/painel-dono/` (fora do git).
- THMÓVEL / PDV MÓVEL (18/12/2026): propaganda `promo-movel-status` (animação `tutoriais/animacoes/promo-movel-status.html`, falas `promo-movel-falas.json`, clipes por `tutoriais/montar-movel.py`; gravação com viewport 540x1170 em `/pdvmovel`, venda de verdade na Demonstração, "Venda normal (sem documento fiscal)", `instalarManter(...,true)` para manter os valores). mp4 em `ajuda/movel/` (fora do git). Offline do THMóvel ainda não afirmar na propaganda.
- PROPAGANDA DE PROSPECÇÃO (pedido do dono pela ferramenta de prospecção, 10/12/2026): `promo-prospeccao-status` (animação `tutoriais/animacoes/promo-prospeccao-status.html`,
  falas em `promo-prospeccao-falas.json`, durações em `promo-prospeccao-dur.json`; pedido original em `docs/agentes/TUTORIAL_PROSPECCAO.md` do app). 57 s em pé, cortes `-parte1/-parte2`
  (até 30 s, para o Status). Usa prints de `.limpo/` (Demonstração). Pendentes do dono: foto da equipe (a cena "Suporte em Prata" usa letreiro, sem foto) e confirmar o número na tela (34) 99777-3262.
- ENTRADA POR FOTO/PDF (17/12/2026): roteiro `61b-entrada-foto.js`; pedido fictício em `tutoriais/entrada-foto/` (gerador `.gerar-pedidos-extra.py`).
  Cada gravação real precisa de pedido com produtos NOVOS e total/nº novos (senão "já foi lançada" ou "Marcar todos" desabilitado). Ação `anexar` no `capturar.js`; `video.js` fecha o popup "Começar o dia".
  Propaganda `promo-entrada-foto-status` (em pé, 55 s): `ANIMAR_HQ=1` + reencode CBR 9 Mbps; clipes reais por `montar-foto.py`. Ajuda do sistema: `p7.js` + rota (app publicado pelo dono). Central: limite 256 MB (publicar só os arquivos novos com `files`).

- LOJA ONLINE (19/12/2026): propaganda `promo-loja-moda-status` (animação `tutoriais/animacoes/promo-loja-moda-status.html`, falas `promo-loja-moda-falas.json`, clipes por `tutoriais/montar-loja.py`
  com `KPC=0.93`; gravações `gravar-loja-cel.js` e `gravar-loja-pc.js`). O dono mandou usar a LOJA DE ROUPA da Demonstração: empresa `EMP_DEMOMODA_LOJA01` (Vila Bela Moda), site real
  `https://thgestor.thiagoinformatica.com.br/loja/demo-moda` (a loja de informática de `EMP_DEMOTHGE_STOR01` NÃO serve para propaganda de loja). Pedido de verdade com cliente fictício (Marina Duarte);
  o painel do dono grava em viewport 1606 e corta a barra lateral. O aviso de etapa ao cliente NÃO sai sozinho: o sistema deixa pronto no WhatsApp (botão "Avisar no WhatsApp"). mp4 em `ajuda/loja-moda/` (fora do git).

- PREÇO + COMPRA INTELIGENTE (19/12/2026): propaganda `promo-preco-status` (animação `tutoriais/animacoes/promo-preco-status.html`, falas `promo-preco-falas.json`, clipes por `tutoriais/montar-preco.py`;
  gravação `tutoriais/gravar-preco.js` na Demonstração `EMP_DEMOTHGE_STOR01`: Preço em janela 1400x1000 e Compra em 1200x1000 para o texto ficar legível em pé; digita margem/quantidade mas NUNCA clica em Aplicar, Pôr na lista nem Mandar no WhatsApp;
  não usar a aba "Alterações de preço" (mostra o nome de quem alterou). mp4 em `ajuda/preco/` (fora do git).
- SAÚDE FISCAL (19/12/2026): propaganda `promo-saude-status` (animação `tutoriais/animacoes/promo-saude-status.html`, falas `promo-saude-falas.json`, clipes por `tutoriais/montar-saude.py`;
  gravação `tutoriais/gravar-saude.js`, janela 1200x1000, SÓ LEITURA: só passa o mouse e clica em "Conferir de novo"; nunca em Corrigir produtos/Atualizar certificado). mp4 em `ajuda/saude-fiscal-promo/` (fora do git).

## REGRA PERMANENTE: PROPAGANDA x TUTORIAL SÃO COISAS DIFERENTES (pedido do dono, 18/12/2026)
- **PROPAGANDA** (quando o dono pedir "propaganda"/"status"): SÓ no formato STATUS, em pé 1080x1920 (~50 s, música, efeitos, voz dele). NUNCA fazer versão deitada de propaganda.
- **TUTORIAL / EXPLICAÇÃO** ("como faz": abre aqui, clica ali): SÓ no formato PAISAGEM 16:9 (`video.js`, 1366x768), para TODOS os clientes. Quem vê no celular gira o aparelho.
  NUNCA fazer versão em pé do tutorial, NUNCA `video_celular`, NUNCA escolher vídeo pelo aparelho. Um tutorial = um vídeo deitado.
- Nunca misturar: tutorial não é propaganda (sem música empolgante/ofertas) e propaganda não ensina passo a passo.
- (O TH Técnico, gravado em pé, é a exceção antiga: o app em si é de celular. Não criar outros assim sem o dono pedir.)

- TH ATENDIMENTO (20/12/2026): propaganda `promo-atende-status` (animação `tutoriais/animacoes/promo-atende-status.html`, falas `promo-atende-falas.json`, durações `promo-atende-dur.json`, fotos em `tutoriais/animacoes/atende/`: jogo da Demonstração e fotos de OS sem pessoas). Conversa SIMULADA, dados fictícios (Carlos Mendes, Loja Exemplo); só afirma o que a IA do THAtende faz (`atendeIA.ts`). HQ para Instagram: `ANIMAR_HQ=1` + CBR 9 Mbps. mp4 em `ajuda/atende-promo/` (fora do git).

## REGRA PERMANENTE: CENAS DE IA NOS VÍDEOS (pedido do dono, 22/12/2026)
- Quando o dono pedir um vídeo "mais profissional" / "com pessoa mexendo, falando" (propaganda ou tutorial), EU gero sozinho as cenas de IA que o vídeo precisar
  e monto tudo aqui no robô de sempre (animação + voz dele + tela real + música). Ele NÃO manda arquivo nenhum e não opera ferramenta nenhuma. Só quando ele pedir: vídeo comum continua sem cena de IA.
- Ferramenta: ElevenLabs (conta dele) por `creative_generate_image` (imagem) e `creative_generate_video` (cena). Imagem → vídeo: gerar a imagem, passar o `node_id` em `connect_from`
  e dizer o movimento. Modelos: `kling-3-pro` (movimento bom, ~US$ 0,93 / 5 s, uso padrão), `veo-3.1-generate-001` (mais realista, com fala/som, ~US$ 2,64 / 6 s),
  `bytedance-seedance-v2.5` (~US$ 2,55 / 5 s). Pessoa FALANDO com a voz dele: imagem + áudio da voz dele (`falar`) em `bytedance-omnihuman-v1.5` (ou `creatify-aurora`).
  Runway Gen-4 Turbo exige imagem de partida (`start_frame`). Runway pela API direta é mais barato (US$ 0,05 a 0,12 por segundo) mas precisa de crédito próprio na API.
- Custo: SEMPRE `estimate_only: true` primeiro. Teto padrão de R$ 50 de cenas por vídeo (US$ 1 = R$ 6): dentro do teto gera sem perguntar; acima disso, avisa o valor e espera.
  Nunca refazer a mesma cena sem necessidade (cada chamada cobra). Cena de IA é curta (5 a 8 s): entra como parte do vídeo, nunca o vídeo inteiro.
- Montagem: baixar o mp4 da cena, extrair quadros (`ffmpeg -vf fps=30,scale=...`) para `tutoriais/animacoes/<nome>/q/<cena>/NNNN.jpg` e tocar como os clipes de tela
  (`clips.js`, como em `promo-atende-status.html`). Tirar o áudio da cena (a voz é sempre a dele). Rostos mudam de cena para cena: não prometer "a mesma pessoa" em todas.
- Pessoa gerada é fictícia (nada de rosto de pessoa real nem de cliente). Propaganda com cena de IA continua com o aviso de conteúdo simulado/dados fictícios.
- TH ATENDIMENTO v4 (22/12/2026): abertura refeita com CENA DE IA (dono gerado falando a frase de gancho com a voz dele: ElevenLabs `bytedance-omnihuman-v1.5`, imagem + fala; quadros em `atende/q/ia0/`, `CLIPS.ia0` no html; fala do c0 trocada no cache de áudio). Custo da cena ≈ US$ 0,70 (com desconto de lançamento).

## TELAS NA FRENTE DA GRAVAÇÃO + VÍDEO CURTO "RECEBER A NOTINHA" (pedido do dono, 22/12/2026)
- Nas gravações aparecem telas/avisos na frente do que se quer mostrar: "Começar o dia" (resumo diário), "Seja bem-vindo", o aviso "O caixa está aberto desde…",
  a faixa "WhatsApp desconectado", o "Quem recebeu?" (vendedor) e os pop-ups depois de finalizar ("Imprimir comprovante?", "Assinar o reparcelamento?", "Reparcelado no Crediário: e agora?").
  O `video.js` (FECHAR_RESUMO) fecha/esconde os avisos sozinho; os pop-ups de finalização o roteiro fecha com `esperar` + `clicar` com `opcional: true`. ANALISAR cada tela nova antes de gravar
  (`TUTORIAL_DEBUG=<arquivo.png>` no `video.js` salva um print da tela no fim/erro da gravação).
- Roteiro `tutoriais/roteiros/40c-receber-notinha.js` (id `receber-notinha`, paisagem, ~4 min): F1 Recebimentos → receber tudo / só algumas parcelas / uma parte agora e o resto no Crediário.
  No F9 NÃO dá para finalizar com valor menor que a notinha: o "pagar um pouco" é parte em Dinheiro + o resto em Crediário (vira nova notinha "Reparcelamento"). Clientes fictícios
  Carlos, Valdir e Telma Exemplo (notinhas criadas em `FinanceAccount`, origem manual); a gravação dá baixa nelas, então PARA REGRAVAR recriar as notinhas (e uma Telma nova se o histórico poluir).
  Nome com primeiro nome comum (ex.: "Rafael Exemplo") é trocado pela máscara ao digitar na busca: usar primeiros nomes raros. Passo vindo do PDV usa `semMenu: true`.
  Falta: prints + tutorial na Central e na Ajuda do sistema (p*.js/rotas/teste), e destacar a linha "Reparcelamento" no passo 8 (o `marcar` não achou o alvo).

- TH ATENDIMENTO v5 (23/12/2026): propaganda `promo-atende2-status` com os vídeos REAIS do dono (`tutoriais/animacoes/atende2/src/dono.mp4` e `whats.mp4`). Animação `tutoriais/animacoes/promo-atende2-status.html`;
  cortes do WhatsApp (sem a espera da IA), máscara do QR/Doc/link e quadros por `tutoriais/animacoes/atende2/preparar.py` (lista `SEG`, `tempos.json`); áudio por `atende2/montar-audio.js`
  (voz ORIGINAL do dono + áudios dele no WhatsApp + narração clonada + música com duck + efeitos), porque o `animar.js` só mistura falas geradas. Gerar: `python3 preparar.py`, `ANIMAR_HQ=1 node tutoriais/animar.js promo-atende2-status`
  (saída mudo) e `node tutoriais/animacoes/atende2/montar-audio.js <mudo.mp4> ajuda/atende-promo/promo-atende2-status.mp4`. 61 s; cortes `-parte1` (30,5 s) e `-parte2`. mp4 fora do git. Nome "THIAGO" no print do WhatsApp continua aparecendo (é o contato do teste dele).

- PET CONSULTAS (24/12/2026): `pet-consultas` (166 s, só leitura; na demo Pet criadas 2 consultas fictícias Fred e Amora) publicado no Thiaguinho; Ajuda do sistema `p12.js`+`imagens12.js`+rota+teste=104 (app NÃO publicado). Todas as 13 telas do Pet têm vídeo.
- LOTE PET + CONSTRUTOR (24/12/2026, pedido do dono: "pode ir fazendo os vídeos do pet, sem perguntar"): vídeos completos (só leitura, empresa Pet demo `EMP_DEMOPETS_HOP001`; Construtor `EMP_DEMOCONS_TRUTOR`) publicados no Thiaguinho: pet-hotelzinho, pet-precos-porte, pet-relatorios, pet-ia, pet-receitas, pet-agenda-online, pet-antes-depois, construtor-obra (além dos 4 Pet anteriores). Lições: página do Pet demora (espera 30-40 s), `manter` para nomes de serviço/"Cobrado R$ 0,00" (masker vira nome de pessoa), `semMenu:true` em passo fora do menu. Ajuda do sistema: `p11.js`+`imagens11.js`+`rotas.js`+teste=103 (14 assuntos) no app, NÃO publicado (dono publica). Guardião do Caixa status refeito em tom de assistente (sem palavras de acusação). Dono vai fazer os demais vídeos do Construtor.
- FERRAMENTAS DE VÍDEO POR IA (pedido do dono, 28/12/2026): ele conectou o OpenArt em 28/12/2026 (`mcp__Openart_MCP__*`, plano Plus, ~7.205 créditos; gasto em créditos, estimar com `openart_model_cost` antes de gerar e perguntar onde salvar) além da Runway (já conectada aqui: `mcp__runway-dev__*`, precisa de crédito na conta Runway Dev) e do ElevenLabs (Kling, Veo, Seedance, OmniHuman). Quando o OpenArt estiver conectado, vídeos de propaganda do TH Gestor, da loja ou de terceiros que ele pedir passam a ser feitos por essas ferramentas; as regras de custo (estimar antes, teto R$ 50) e de voz dele continuam valendo. Tutorial continua no `video.js` (tela real), sem IA.

## REGRA PERMANENTE: VÍDEOS DE PROPAGANDA PARA PATROCINAR NO INSTAGRAM + ECONOMIA DE CRÉDITO (pedido do dono, 28/12/2026)
- TODO vídeo de propaganda (TH Gestor, loja, agências, terceiros, qualquer um que o dono pedir) sai com qualidade TOP para ele poder POSTAR e PATROCINAR no Instagram (os vídeos feitos aqui antes ele não conseguia patrocinar).
  Padrão: em pé 1080x1920, 30 fps, H.264 (yuv420p, +faststart), CBR ~9 Mbps (`ANIMAR_HQ=1` + reencode), áudio AAC estéreo 48 kHz, volume nivelado em -14 LUFS, sem marca d'água de ferramenta, texto dentro da área segura (evitar topo e rodapé cobertos pela interface), legenda queimada, sem pixelização/borrão nem quadros duplicados, duração curta (até ~30 s nos anúncios; status em cortes). Conferir o arquivo final com `ffprobe` e olhar quadros antes de mandar.
  Não afirmar nada que não seja verdade no sistema (anúncio patrocinado é revisado); dados fictícios e aviso de conteúdo simulado onde houver cena de IA.
- ECONOMIA DE CRÉDITO: gerar no OpenArt SÓ as cenas curtas (5 a 8 s) que precisam de IA, testar roteiro/enquadramento com modelo barato (imagem ou Vivix W1) antes de gastar no modelo premium, nunca refazer cena sem necessidade, e JUNTAR tudo aqui no robô (tela real do sistema, voz dele do ElevenLabs, música, efeitos, cortes). Estimar com `openart_model_cost` antes; perguntar onde salvar antes da 1ª geração do chat.
- Voz sempre a dele (ElevenLabs, clone profissional). Imagens: OpenArt (os créditos do ElevenLabs ficam para a voz).

## REGRA PERMANENTE: UNIFORME DA THIAGO INFORMÁTICA / TH GESTOR NAS CENAS DE IA (pedido do dono, 28/12/2026)
- Toda cena de IA da Thiago Informática / TH Gestor (propaganda, anúncio, qualquer vídeo ou imagem) em que apareça um FUNCIONÁRIO ou o dono/atendente da loja usa este uniforme:
  camiseta gola polo VERMELHA, manga curta, com detalhes AZUIS na gola e nas barras das mangas, e a LOGO da Thiago Informática no bolso do lado ESQUERDO do peito (ovalada azul e vermelha, "THIAGO INFORMÁTICA SISTEMAS").
- A logo é `tutoriais/animacoes/logo.png` (transparente, 661x267; o dono confirmou ser a oficial). No OpenArt ela já foi enviada (upload `6dOr8jlDm2iGzxvJmgz3`); em imagem nova, enviar de novo com `openart_upload_sign` + PUT (curl) e passar em `visualReferences` com a imagem da pessoa, pedindo a logo "reproduzida exatamente, pequena, nítida, escrita certa".
- Cliente (quem compra) NÃO usa uniforme. Conferir a logo e a grafia na imagem gerada antes de animar; se sair torta, regerar a imagem (barato) em vez de animar.

- ANÚNCIO COBRANÇA + TRAZER DE VOLTA + TH ATENDIMENTO (28/12/2026, teste OpenArt, 30 s): `promo-cobranca-status` (animação `tutoriais/animacoes/promo-cobranca-status.html`, quadros em `animacoes/cobranca/q/c1..c3`
  a partir dos clipes Kling 3 Omni; prints limpos por `TUTORIAL_ROTEIROS=tutoriais/promo-roteiros TUTORIAL_SAIDA=tutoriais/.limpo node tutoriais/capturar.js promo-cobranca`; zap de `atende2/q/zap`).
  Imagens-base: Nano Banana Pro image2image com o quadro do vídeo do dono (boné verde-oliva + polo + logo) e a logo como 2ª referência; clipes `kling-3-omni` image2video, 5 s, `pro`, sem som (175 créditos cada). Gerar: `ANIMAR_HQ=1 node tutoriais/animar.js promo-cobranca-status`
  e reencode `-b:v 9M -minrate 9M -maxrate 9M -bufsize 18M -x264-params nal-hrd=cbr`. mp4 em `ajuda/cobranca-promo/` (fora do git). Gasto ~1.000 créditos OpenArt. Sem telefone no CTA (dono confirma o número antes).
- ANÚNCIO v2 CINEMATOGRÁFICO (28/12/2026, dono reprovou a v1 por ser "só tela com texto"): `promo-cobranca2-status` = HISTÓRIA em 5 cenas de IA filmadas (funcionária de uniforme no computador, cliente em casa recebendo e pagando, cliente no sofá mandando mensagem,
  funcionário no balcão com o celular acendendo, loja cheia) intercaladas com as telas reais em 3D sobre o último quadro da cena anterior, grão de filme, vinheta e clarão nos cortes. Animação `tutoriais/animacoes/promo-cobranca2-status.html`, quadros `animacoes/cobranca/q/a1..a5`.
  LIÇÃO: anúncio profissional = pessoas em cena + movimento de câmera + telas como inserts, NUNCA só slides animados. Imagens Nano Banana Pro image2image com a logo de referência (40 créditos cada); clipes Kling 3 Omni `pro` 5 s sem som (175 cada); limite do plano Plus: 4 vídeos ao mesmo tempo.
  Funcionários fictícios de uniforme (sem o dono). Gasto total do anúncio ≈ 1.900 créditos. mp4 em `ajuda/cobranca-promo/` (fora do git).
