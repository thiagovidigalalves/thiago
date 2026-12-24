// TH Pet: Consultas do veterinário. Só leitura: abre o formulário da consulta, mas não salva nada.
const FIM = ' Qualquer dúvida, é só chamar no grupo de suporte.';
const V = (t) => ({ css: `text="${t}" >> visible=true` });
module.exports = {
  id: 'pet-consultas',
  ordem: 87.1,
  grupo: 'TH Pet',
  valoresReais: true,
  empresa: 'EMP_DEMOPETS_HOP001',
  titulo: 'Consultas do pet: queixa, exame, receita, valor e retorno',
  resumo: 'Registre a consulta do veterinário do começo ao fim: o que o pet sente, o exame, a receita, o valor a receber, o retorno e a pergunta "Como está?" pelo WhatsApp.',
  fala: 'Oi! Aqui é o Thiago, da Thiago Informática. Neste vídeo eu vou te mostrar como registrar a consulta do veterinário: o que o pet está sentindo, o exame, a receita, o valor e o retorno. Bora lá!',
  assunto: { chave: ['consulta do pet', 'consultas pet', 'consulta veterinária', 'veterinário', 'receituário', 'diagnóstico do pet', 'retorno da consulta', 'como está o pet'], acoes: ['como', 'fazer', 'criar', 'registrar', 'lançar', 'atender'], rotas: ['/petshop/consultas'] },
  passos: [
    {
      ir: '/petshop/consultas', espera: 40000,
      fala: 'Vai em Comercial, Consultas. Aqui ficam todas as consultas do veterinário, separadas dos banhos e tosas. Cada cartão mostra o pet, o dono, o dia, a situação, o diagnóstico e o retorno. Em cima você filtra por período, situação e veterinário, ou procura pelo pet.',
      titulo: 'Abra as Consultas',
      texto: 'No menu, clique em Comercial, Consultas. Aqui ficam as consultas do veterinário, separadas dos banhos e tosas. Cada cartão mostra o pet, o dono, o dia, a situação (Marcada, Em atendimento, A receber, Paga, Terminada ou Cancelada), o diagnóstico e o retorno. Filtre pelo período, pela situação e pelo veterinário, ou procure pelo pet, dono, motivo ou número.',
      marcar: [
        { alvo: V('🩺 Consultas'), legenda: 'Consultas' },
        { alvo: { papel: 'button', nome: '+ Nova consulta' }, legenda: 'Nova consulta' },
        { alvo: { placeholder: /Pet, dono, motivo/ }, legenda: 'Procurar' },
      ],
    },
    {
      antes: [{ tipo: 'clicar', alvo: { papel: 'button', nome: '+ Nova consulta' }, seguro: true, espera: 5000 }],
      fala: 'Pra registrar uma consulta, clica em Nova consulta. Passo um: qual pet. Procura pelo nome dele ou do dono. Quando escolhe, aparecem a idade, o peso e os avisos de cuidado, como alergia, e as vacinas. Depois o dia, a hora, e quem ganha a comissão.',
      titulo: 'Escolha o pet, o dia e a hora',
      texto: 'Clique em + Nova consulta. No passo 1, Qual pet?, procure o pet pelo nome dele ou do dono. Aparecem a idade, o peso, os avisos de cuidado e as vacinas. Escolha o Dia e a Hora. Se a loja paga comissão, escolha Quem ganha a comissão.',
      marcar: [
        { alvo: V('Qual pet?'), legenda: 'Passo 1: o pet' },
        { alvo: V('Dia'), legenda: 'Dia' },
        { alvo: V('Hora'), legenda: 'Hora' },
      ],
    },
    {
      fala: 'Passo dois: o que ele está sentindo. Toca nos sintomas que o dono contou, como vômito, coceira ou falta de apetite, e escreve com as palavras dele, por exemplo: vomitou três vezes desde ontem.',
      titulo: 'O que o pet está sentindo',
      texto: 'No passo 2, O que ele está sentindo?, toque nos sintomas que o dono contou. Escreva também o que o dono contou, por exemplo: vomitou 3 vezes desde ontem.',
      marcar: [
        { alvo: V('O que ele está sentindo?'), legenda: 'Passo 2: sintomas' },
        { alvo: { placeholder: /O que o dono contou/ }, legenda: 'O que o dono contou' },
      ],
    },
    {
      fala: 'Passo três: o exame. Coloca o peso e a temperatura, o diagnóstico ou a suspeita, o que foi achado e o que foi feito. Fecha com o nome do veterinário e o CRMV dele. O veterinário da última consulta já vem preenchido.',
      titulo: 'Exame e diagnóstico',
      texto: 'No passo 3, Exame, preencha o Peso (kg), a Temperatura (°C) e o Diagnóstico ou suspeita. Escreva O que foi achado e O que foi feito. Preencha o Veterinário(a) e o CRMV. O veterinário da última consulta já vem preenchido.',
      marcar: [
        { alvo: V('Peso (kg)'), legenda: 'Peso' },
        { alvo: V('Temperatura (°C)'), legenda: 'Temperatura' },
        { alvo: V('Diagnóstico ou suspeita'), legenda: 'Diagnóstico' },
        { alvo: V('Veterinário(a)'), legenda: 'Quem atendeu' },
      ],
    },
    {
      antes: [{ tipo: 'clicar', alvo: { papel: 'button', nome: '💊 Fazer receituário' }, seguro: true, espera: 2500 }],
      fala: 'Passo quatro: a receita. Clica em Fazer receituário, coloca os remédios com a dose e os dias, as orientações pro dono, e deixa marcado Avisar o dono no fim do tratamento. Se não precisa de receita, é só clicar em Sem receita.',
      titulo: 'Faça o receituário',
      texto: 'No passo 4, Receita, clique em 💊 Fazer receituário. Coloque os medicamentos com a dose e os dias, escreva as Orientações e deixe marcado Avisar o dono no fim do tratamento. Se a consulta não tem receita, clique em Sem receita.',
      marcar: [
        { alvo: V('Receita'), legenda: 'Passo 4: receita' },
        { alvo: { placeholder: /repouso, sem banho/ }, legenda: 'Orientações' },
        { alvo: { texto: /Avisar o dono no fim do tratamento/ }, legenda: 'Avisar o dono' },
      ],
    },
    {
      fala: 'Passo cinco: o valor. Toca nos serviços que você fez, ou escolhe em Outro serviço. Se usou vacina, remédio ou produto, procura aqui e ele já sai do estoque. O total aparece embaixo.',
      titulo: 'Coloque o valor da consulta',
      texto: 'No passo 5, Valor, toque nos serviços feitos ou escolha em + Outro serviço. Se usou vacina, remédio ou produto, procure em Vacina, remédio ou produto usado: ele sai do estoque. O Total aparece embaixo.',
      marcar: [
        { alvo: V('Valor'), legenda: 'Passo 5: valor' },
        { alvo: { placeholder: /Vacina, remédio ou produto usado/ }, legenda: 'Produto do estoque' },
        { alvo: { texto: /^Total:/ }, legenda: 'Total' },
      ],
    },
    {
      fala: 'Passo seis: depois da consulta. Você escolhe se o sistema pergunta pro dono no WhatsApp, "Como está o pet?", amanhã ou em alguns dias, e marca a data do retorno.',
      titulo: 'Como está? e retorno',
      texto: 'No passo 6, Depois da consulta, escolha quando perguntar no WhatsApp "Como está o pet?" (Amanhã, Em 3 dias, Em 7 dias, ou outro dia) e marque a data do Retorno.',
      marcar: [
        { alvo: V('Depois da consulta'), legenda: 'Passo 6' },
        { alvo: V('Retorno'), legenda: 'Data do retorno' },
      ],
    },
    {
      fala: 'Embaixo ficam os botões: Salvar, Salvar e imprimir receita, Salvar e receber, que leva o valor pro caixa, e Terminar sem cobrar. Quando a consulta já foi recebida, o valor não muda mais.',
      titulo: 'Salvar, receber ou terminar',
      texto: 'Embaixo ficam os botões: Salvar, 🖨️ Salvar e imprimir receita, 💰 Salvar e receber (leva o valor para o caixa) e ✅ Terminar sem cobrar. Depois de recebida, o valor da consulta não muda mais.',
      marcar: [
        { alvo: { papel: 'button', nome: 'Salvar' }, legenda: 'Salvar' },
        { alvo: { texto: /Salvar e imprimir receita/ }, legenda: 'Imprimir receita' },
        { alvo: { papel: 'button', nome: 'Fechar' }, legenda: 'Fechar' },
      ],
    },
    {
      antes: [{ tipo: 'clicar', alvo: { papel: 'button', nome: 'Fechar' }, seguro: true, espera: 3000 }],
      fala: 'De volta na lista, cada consulta tem os botões: Abrir, Receber, a receita pra imprimir, em PDF ou pelo WhatsApp, e o Como está, que manda a pergunta pro dono. Lançou no lugar errado? O botão É um serviço passa pra Serviços. E a aba Receitas guarda todas as receitas.' + FIM,
      titulo: 'Na lista: receber, receita e Como está?',
      texto: 'De volta à lista, cada consulta tem os botões Abrir, 💰 Receber, 🖨️ Receita, PDF, 💬 Receita (manda pelo WhatsApp) e 💬 Como está?. Lançou no lugar errado? O botão 🛁 É um serviço passa a consulta para Serviços. A aba 📄 Receitas guarda todas as receitas.' + FIM,
      marcar: [
        { alvo: { css: 'button:text-is("Abrir") >> visible=true >> nth=1' }, legenda: 'Abrir a consulta' },
        { alvo: { css: 'button:has-text("Receber") >> visible=true' }, legenda: 'Receber' },
        { alvo: { css: 'button:has-text("Como está?") >> visible=true' }, legenda: 'Como está?' },
        { alvo: V('📄 Receitas'), legenda: 'Aba Receitas' },
      ],
    },
  ],
};
