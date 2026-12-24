// TH Pet: Antes e depois (fotos do pet). Só leitura: não anexa nem salva fotos.
const FIM = ' Qualquer dúvida, é só chamar no grupo de suporte.';
module.exports = {
  id: 'pet-antes-depois',
  ordem: 87.05,
  grupo: 'TH Pet',
  empresa: 'EMP_DEMOPETS_HOP001',
  titulo: 'Antes e depois: as fotos do pet no banho e na tosa',
  resumo: 'Guarde a foto do pet antes e depois do banho ou da tosa, por dono e por pet, e encontre as fotos depois pelo período ou pela busca.',
  fala: 'Oi! Aqui é o Thiago, da Thiago Informática. Neste vídeo eu vou te mostrar o Antes e depois: como guardar a foto do pet antes e depois do banho e da tosa, e achar depois. Bora lá!',
  assunto: { chave: ['antes e depois', 'foto do pet', 'foto antes e depois do banho', 'foto da tosa', 'fotos do pet', 'galeria do pet'], acoes: ['como', 'guardar', 'tirar', 'salvar', 'achar'], rotas: ['/petshop/antes-depois'] },
  passos: [
    {
      ir: '/petshop/antes-depois', espera: 30000,
      fala: 'Vai em Comercial, Antes e depois. Aqui você guarda as fotos do pet, de como ele chegou e de como ficou. É ótimo pra mostrar o seu trabalho pro dono.',
      titulo: 'Abra o Antes e depois',
      texto: 'No menu, clique em Comercial, Antes e depois. Aqui você guarda as fotos do pet, de como ele chegou e de como ficou.',
      marcar: [
        { alvo: { texto: /Antes e depois/ }, legenda: 'Antes e depois' },
        { alvo: { papel: 'button', nome: 'Salvar fotos' }, legenda: 'Salvar fotos' },
      ],
    },
    {
      fala: 'Primeiro escolhe o dono. Depois, o pet dele aparece pra você escolher. Cada dono pode ter mais de um pet.',
      titulo: 'Escolha o dono e o pet',
      texto: 'Em Dono, escolha o dono. Em Pet, escolha o pet dele (a lista mostra os pets daquele dono).',
      marcar: [
        { alvo: { css: 'main select >> visible=true >> nth=0' }, legenda: 'Escolha o dono' },
        { alvo: { css: 'main select >> visible=true >> nth=1' }, legenda: 'Depois o pet' },
      ],
    },
    {
      fala: 'Aqui você anexa a foto do antes e a foto do depois. Pode escolher do computador ou do celular. Quando tiver as duas, clica em Salvar fotos, e elas ficam guardadas no nome do pet.',
      titulo: 'Anexe as fotos e salve',
      texto: 'Clique em Antes e escolha a foto de como o pet chegou. Clique em Depois e escolha a foto de como ele ficou. Clique em Salvar fotos.',
      marcar: [
        { alvo: { texto: /📷 Antes/ }, legenda: 'Foto do antes' },
        { alvo: { texto: /📷 Depois/ }, legenda: 'Foto do depois' },
        { alvo: { papel: 'button', nome: 'Salvar fotos' }, legenda: 'Salvar fotos' },
      ],
    },
    {
      fala: 'Pra achar as fotos depois, escolhe o período: hoje, sete dias, este mês, mês passado ou tudo. Ou digita o nome do pet ou do dono na busca. Qualquer dúvida, é só chamar no grupo de suporte.',
      titulo: 'Encontre as fotos depois',
      texto: 'Escolha o período (Hoje, 7 dias, Este mês, Mês passado ou Tudo) ou digite o nome do pet ou do dono na busca.' + FIM,
      marcar: [
        { alvo: { css: 'text="Tudo" >> visible=true' }, legenda: 'Escolha o período' },
        { alvo: { placeholder: 'Pet ou dono' }, legenda: 'Busque pet ou dono' },
      ],
    },
  ],
};
