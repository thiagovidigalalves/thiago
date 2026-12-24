// TH Pet: Receitas do pet. Só leitura: abre o formulário mas não salva receita.
const FIM = ' Qualquer dúvida, é só chamar no grupo de suporte.';
const V = (t) => ({ css: `text="${t}" >> visible=true` });
module.exports = {
  id: 'pet-receitas',
  ordem: 86.9,
  grupo: 'TH Pet',
  empresa: 'EMP_DEMOPETS_HOP001',
  titulo: 'Receitas do pet: como fazer a receita e lembrar o dono do retorno',
  resumo: 'Faça a receita do pet com os medicamentos, a dose e os dias, as orientações e a data de retorno, e deixe o sistema lembrar o dono pelo WhatsApp.',
  fala: 'Oi! Aqui é o Thiago, da Thiago Informática. Neste vídeo eu vou te mostrar como fazer a receita do pet: os medicamentos, as orientações, o retorno, e o lembrete pro dono. Bora lá!',
  assunto: { chave: ['receita do pet', 'receitas pet', 'fazer receita', 'receita veterinária', 'medicamento do pet', 'dose do remédio', 'retorno do pet', 'receituário'], acoes: ['como', 'fazer', 'criar', 'emitir', 'lançar'], rotas: ['/petshop/receitas'] },
  passos: [
    {
      ir: '/petshop/receitas', espera: 30000,
      fala: 'Vai em Comercial, Receitas. Aqui ficam todas as receitas que você já fez, e você filtra por período: hoje, sete dias, este mês, mês passado ou tudo. Repara no aviso: aqui é receita simples. Medicamento de controle especial exige o receituário próprio.',
      titulo: 'Abra as Receitas do pet',
      texto: 'No menu, clique em Comercial, Receitas. Aqui ficam as receitas já feitas. Filtre por Hoje, 7 dias, Este mês, Mês passado ou Tudo. Atenção: é receita simples. Medicamentos de controle especial exigem receituário próprio.',
      marcar: [
        { alvo: { texto: /Receitas do pet/ }, legenda: 'Receitas do pet' },
        { alvo: { texto: /controle especial/ }, legenda: 'Só receita simples' },
        { alvo: { papel: 'button', nome: '+ Nova receita' }, legenda: 'Nova receita' },
      ],
    },
    {
      antes: [{ tipo: 'clicar', alvo: { papel: 'button', nome: '+ Nova receita' }, seguro: true, espera: 3000 }],
      fala: 'Pra fazer uma receita, clica em Nova receita. Primeiro procura o pet pelo nome dele ou do dono. Depois coloca o nome do veterinário, o CRMV dele e a data da receita.',
      titulo: 'Escolha o pet e o veterinário',
      texto: 'Clique em + Nova receita. Procure o Pet pelo nome dele ou do dono. Preencha o Veterinário(a), o CRMV e a Data.',
      marcar: [
        { alvo: { placeholder: 'Nome do pet ou do dono' }, legenda: 'Qual pet' },
        { alvo: V('Veterinário(a)'), legenda: 'Quem receitou' },
        { alvo: V('CRMV'), legenda: 'CRMV' },
      ],
    },
    {
      fala: 'Agora os medicamentos. Escreve o nome do remédio, a dose, de quanto em quanto tempo, e por quantos dias. Se precisar, uma observação, tipo dar com comida. Tem mais de um remédio? Clica em Outro medicamento. E se errou, é só clicar em Tirar.',
      titulo: 'Coloque os medicamentos',
      texto: 'Em Medicamentos, escreva o Medicamento, a Dose (ex.: 1 comprimido), de quanto em quanto tempo (ex.: de 12 em 12 h) e os Dias. Se precisar, escreva uma Observação (ex.: dar com comida). Para outro remédio, clique em + Outro medicamento. Para apagar, clique em Tirar.',
      marcar: [
        { alvo: { placeholder: 'Medicamento' }, legenda: 'Nome do remédio' },
        { alvo: { placeholder: /Dose/ }, legenda: 'Dose' },
        { alvo: { placeholder: /de 12 em 12 h/ }, legenda: 'De quanto em quanto tempo' },
        { alvo: { papel: 'button', nome: '+ Outro medicamento' }, legenda: 'Mais um remédio' },
      ],
    },
    {
      fala: 'Embaixo, as orientações pro dono, tipo repouso, evitar banho por sete dias. Marca a data do retorno. E deixa marcado Lembrar o dono no WhatsApp, que ele recebe o aviso do retorno e do fim do tratamento. Pra terminar, clica em Salvar receita.',
      titulo: 'Orientações, retorno e salvar',
      texto: 'Escreva as Orientações (ex.: repouso, evitar banho por 7 dias) e a data do Retorno. Deixe marcado Lembrar o dono no WhatsApp do retorno e do fim do tratamento. Clique em Salvar receita.',
      marcar: [
        { alvo: { placeholder: /repouso, evitar banho/ }, legenda: 'Orientações' },
        { alvo: V('Retorno'), legenda: 'Data do retorno' },
        { alvo: { texto: /Lembrar o dono no WhatsApp/ }, legenda: 'Lembrar o dono' },
        { alvo: { papel: 'button', nome: 'Salvar receita' }, legenda: 'Salvar' },
      ],
    },
    {
      antes: [{ tipo: 'clicar', alvo: { papel: 'button', nome: 'Fechar' }, seguro: true, espera: 2000 }],
      fala: 'Pronto: a receita fica guardada na lista, e quando precisar é só procurar pelo pet ou pelo dono e escolher o período. Qualquer dúvida, é só chamar no grupo de suporte.',
      titulo: 'Encontre receitas antigas',
      texto: 'As receitas ficam guardadas na lista. Escolha o período (Hoje, 7 dias, Este mês, Mês passado ou Tudo) e use a busca para achar pelo pet ou pelo dono.' + FIM,
      marcar: [
        { alvo: V('Tudo'), legenda: 'Escolha o período' },
        { alvo: { papel: 'button', nome: '+ Nova receita' }, legenda: 'Nova receita' },
      ],
    },
  ],
};
