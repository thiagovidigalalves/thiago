// TH Pet: Agendamento online (link para o cliente agendar). Só leitura: não liga o link nem salva.
const FIM = ' Qualquer dúvida, é só chamar no grupo de suporte.';
const V = (t) => ({ css: `text="${t}" >> visible=true` });
module.exports = {
  id: 'pet-agenda-online',
  ordem: 87.0,
  grupo: 'TH Pet',
  empresa: 'EMP_DEMOPETS_HOP001',
  titulo: 'Agendamento online: o cliente marca o horário pelo link',
  resumo: 'Ligue o link de agendamento, escolha os serviços, os dias e os horários, e receba os pedidos dos clientes para confirmar.',
  fala: 'Oi! Aqui é o Thiago, da Thiago Informática. Neste vídeo eu vou te mostrar o agendamento online: o seu cliente marca o horário sozinho, por um link, e você só confirma. Bora lá!',
  assunto: { chave: ['agendamento online', 'link de agendamento', 'cliente agendar sozinho', 'agenda online pet', 'marcar banho pelo link', 'pedidos de agendamento', 'horários do pet shop'], acoes: ['como', 'ligar', 'configurar', 'confirmar', 'agendar'], rotas: ['/petshop/agenda-online'] },
  passos: [
    {
      ir: '/petshop/agenda-online', espera: 30000,
      fala: 'Vai em Comercial, Agendamento online. Aqui você liga o link que o seu cliente usa pra marcar banho, tosa ou consulta sem precisar te chamar no WhatsApp. É só marcar Ligar o link, e salvar pra criar o endereço.',
      titulo: 'Abra o Agendamento online',
      texto: 'No menu, clique em Comercial, Agendamento online. Marque Ligar o link para os clientes agendarem e clique em Salvar agenda para criar o link.',
      marcar: [
        { alvo: { texto: /Agendamento online/ }, legenda: 'Agendamento online' },
        { alvo: { texto: /Ligar o link para os clientes agendarem/ }, legenda: 'Ligar o link' },
        { alvo: { texto: /Salve para criar o link/ }, legenda: 'O link nasce ao salvar' },
      ],
    },
    {
      fala: 'Em Serviços, escreve o que o cliente pode agendar, separado por vírgula: banho, banho e tosa, tosa higiênica, consulta, vacina. Só o que estiver aqui aparece pra ele escolher.',
      titulo: 'Escolha os serviços',
      texto: 'Em Serviços (separados por vírgula), escreva o que o cliente pode agendar, por exemplo: Banho, Banho e tosa, Tosa higiênica, Consulta, Vacina. Só esses aparecem para ele escolher.',
      marcar: [{ alvo: V('Serviços (separados por vírgula)'), legenda: 'O que ele pode agendar' }],
    },
    {
      fala: 'Agora os dias e os horários. Marca os dias de atendimento: os azuis estão ligados. Depois, a hora que abre, a hora que fecha, de quantos em quantos minutos tem um horário, e quantas vagas tem em cada horário.',
      titulo: 'Defina dias e horários',
      texto: 'Em Dias de atendimento, marque os dias em que você atende (os azuis estão ligados). Escolha a hora que Abre, a que Fecha, o intervalo (A cada, em minutos) e as Vagas por horário.',
      marcar: [
        { alvo: V('Dias de atendimento'), legenda: 'Dias que atende' },
        { alvo: V('Abre'), legenda: 'Hora que abre' },
        { alvo: V('A cada (min)'), legenda: 'Intervalo' },
        { alvo: V('Vagas por horário'), legenda: 'Vagas' },
      ],
    },
    {
      fala: 'Antecedência é quantas horas antes o cliente precisa marcar, e dias à frente é até quantos dias ele pode agendar. Dá pra deixar um recado na página, tipo chegue dez minutos antes. E tem um modo de teste, que abre o serviço já preenchido pra você conferir antes de salvar. Pra terminar, clica em Salvar agenda.',
      titulo: 'Antecedência, recado e salvar',
      texto: 'Antecedência (h) é quantas horas antes o cliente precisa marcar. Dias à frente é até quantos dias ele pode agendar. No Recado na página, escreva um aviso (ex.: chegue 10 minutos antes). Clique em Salvar agenda.',
      marcar: [
        { alvo: V('Antecedência (h)'), legenda: 'Quanto antes' },
        { alvo: V('Dias à frente'), legenda: 'Até quantos dias' },
        { alvo: { placeholder: /chegue 10 minutos antes/ }, legenda: 'Recado' },
        { alvo: { papel: 'button', nome: 'Salvar agenda' }, legenda: 'Salvar' },
      ],
    },
    {
      fala: 'Quando o cliente pedir, o pedido cai aqui em Pedidos novos. Você olha, e confirma. Os pedidos que você aceitou ficam em Confirmados, e o que já passou fica no Histórico. Qualquer dúvida, é só chamar no grupo de suporte.',
      titulo: 'Confirme os pedidos',
      texto: 'Os pedidos dos clientes caem em Pedidos novos. Confira e confirme. Os aceitos ficam em Confirmados, e o que já passou fica no Histórico. Use a busca para achar por pet, dono ou serviço.' + FIM,
      marcar: [
        { alvo: { texto: /Pedidos novos/ }, legenda: 'Pedidos novos' },
        { alvo: { texto: /Confirmados/ }, legenda: 'Confirmados' },
        { alvo: { texto: /Histórico/ }, legenda: 'Histórico' },
      ],
    },
  ],
};
