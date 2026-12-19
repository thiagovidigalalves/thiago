// Saúde fiscal (pedido do dono, 18/12/2026): o sistema confere sozinho o que pode travar as notas e leva direto para corrigir.
// TUTORIAL = sempre PAISAGEM. SÓ LEITURA: não clica em "Corrigir produtos" (mexe no cadastro fiscal de milhares de produtos).
module.exports = {
  id: 'saude-fiscal',
  ordem: 88.5,
  grupo: 'Fiscal',
  titulo: 'Saúde fiscal: o que pode travar suas notas',
  resumo: 'Uma nota de 0 a 100 para a sua empresa, com o que fazer agora, em ordem de importância: certificado, notas com erro, produtos sem NCM e o resumo do PGDAS.',
  fala: 'Oi! Aqui é o Thiago, da Thiago Informática. Neste vídeo eu vou te mostrar a Saúde Fiscal: o sistema confere sozinho o que pode travar as suas notas, e te leva direto pra corrigir. Bora lá!',
  gravaDados: false,
  valoresReais: true,
  empresa: 'EMP_DEMOTHGE_STOR01',
  antesDeComecar: 'A Saúde fiscal é liberada por empresa e só aparece para quem emite nota pelo sistema. Se não aparecer no menu Fiscal, chame o suporte.',
  assunto: { chave: ['saúde fiscal', 'saude fiscal', 'o que trava a nota', 'nota travada', 'nota de 0 a 100', 'certificado vencendo', 'pgdas', 'limite do mei', 'ncm errado'], acoes: ['ver', 'conferir', 'corrigir', 'saber', 'como'], rotas: ['/fiscal/saude'] },
  passos: [
    {
      ir: '/fiscal/saude', espera: 14000,
      titulo: 'Abra a Saúde fiscal',
      texto: 'No menu, clique em Fiscal, Acompanhar, Saúde fiscal. O sistema confere a sua empresa na hora e dá uma nota de zero a cem.',
      fala: 'No menu, clica em Fiscal, Acompanhar, Saúde fiscal. O sistema confere a sua empresa na hora, e dá uma nota de zero a cem.',
      marcar: [
        { alvo: { texto: 'de 100', exato: true }, legenda: 'Nota' },
        { alvo: { papel: 'heading', nome: /Saúde fiscal/ }, legenda: 'Saúde fiscal' },
      ],
    },
    {
      titulo: 'A cor mostra a gravidade',
      texto: 'Verde, está tudo certo. Amarelo, precisa de atenção. Vermelho, tem coisa que pode travar suas notas. Embaixo da nota aparece o seu regime e o CNPJ.',
      fala: 'A cor mostra a gravidade. Verde, tudo certo. Amarelo, atenção. E vermelho, tem coisa que pode travar as suas notas.',
      marcar: [{ alvo: { texto: /pode travar suas notas|tudo certo|atenção|Atenção/ }, legenda: 'Situação' }],
    },
    {
      titulo: 'Os quatro resumos',
      texto: 'Logo abaixo ficam quatro quadros: a validade do certificado digital, as notas com erro, os produtos com cadastro fiscal para ajustar, e o resumo do PGDAS. Clicou no quadro, o sistema leva direto para a tela de resolver.',
      fala: 'Logo abaixo ficam quatro quadros. A validade do certificado digital. As notas com erro. Os produtos pra ajustar. E o resumo do PGDAS. Clicou no quadro, ele te leva direto pra resolver.',
      marcar: [
        { alvo: { texto: 'Certificado digital', exato: true }, legenda: 'Certificado' },
        { alvo: { texto: 'Notas com erro', exato: true }, legenda: 'Notas com erro' },
        { alvo: { texto: 'Produtos para ajustar', exato: true }, legenda: 'Produtos' },
        { alvo: { texto: 'Resumo do PGDAS', exato: true }, legenda: 'PGDAS' },
      ],
    },
    {
      antes: [{ tipo: 'rolar', y: 420, espera: 1200 }],
      titulo: 'O que fazer agora',
      texto: 'Aqui está a lista do que fazer, em ordem de importância. O vermelho trava a nota. O amarelo é pra não dar problema depois. Cada item tem um botão que leva direto para corrigir.',
      fala: 'E aqui, a lista do que fazer agora, em ordem de importância. O vermelho trava a nota. O amarelo é pra não dar problema depois. Cada item tem um botão que te leva direto pra corrigir.',
      marcar: [
        { alvo: { texto: 'O que fazer agora', exato: true }, legenda: 'Lista' },
        { alvo: { papel: 'button', nome: /Corrigir .* produtos|Atualizar certificado/ }, legenda: 'Ir corrigir' },
      ],
      dica: 'O botão "Corrigir produtos" abre a Correção fiscal, que arruma o NCM de vários produtos de uma vez.',
    },
    {
      antes: [{ tipo: 'rolar', y: 700, espera: 1200 }],
      titulo: 'O que já está certo',
      texto: 'Mais embaixo, em verde, ficam as conferências que já passaram. Passe o mouse em cada uma pra ver o detalhe.',
      fala: 'Mais embaixo, em verde, ficam as conferências que já estão certas. Passa o mouse em cada uma, pra ver o detalhe.',
      marcar: [{ alvo: { texto: /Está tudo certo com/ }, legenda: 'Tudo certo' }],
    },
    {
      antes: [{ tipo: 'rolar', y: -1500, espera: 1000 }, { tipo: 'clicar', alvo: { papel: 'button', nome: /Conferir de novo/ }, seguro: true, espera: 9000 }],
      titulo: 'Corrigiu? Confira de novo',
      texto: 'Depois de corrigir, clique em Conferir de novo, e a nota é recalculada na hora. A tela só lê: nada é alterado sem você clicar.',
      fala: 'Corrigiu alguma coisa? Clica em Conferir de novo, e a nota é recalculada na hora. A tela só lê. Nada muda sem você clicar.',
      marcar: [{ alvo: { papel: 'button', nome: /Conferir de novo/ }, legenda: 'Conferir de novo' }],
    },
    {
      ir: '/fiscal/resumo-pgdas', espera: 9000,
      titulo: 'Resumo para o PGDAS',
      texto: 'O quadro do PGDAS leva ao Resumo: ele mostra, do mês, quanto você vendeu com substituição tributária e com PIS/COFINS monofásico, e ensina passo a passo o que marcar no PGDAS-D.',
      fala: 'E o quadro do PGDAS leva pra esse resumo. Ele mostra quanto você vendeu no mês com substituição tributária e monofásico, e ensina, passo a passo, o que marcar no PGDAS-D. Sobrou dúvida, é só falar com o seu contador.',
      marcar: [
        { alvo: { texto: /Como lançar no PGDAS/ }, legenda: 'Passo a passo' },
        { alvo: { papel: 'button', nome: /Imprimir/ }, legenda: 'Imprimir' },
      ],
    },
  ],
};
