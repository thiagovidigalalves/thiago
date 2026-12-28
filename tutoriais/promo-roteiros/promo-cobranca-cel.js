// Prints LIMPOS em formato de celular (em pé) para o anúncio: telas grandes e legíveis. Só leitura, Demonstração.
module.exports = {
  id: 'promo-cobranca-cel', ordem: 999, grupo: 'Propaganda', titulo: 'Promo cobrança celular', resumo: 'prints limpos celular', fala: '',
  celular: true, gravaDados: false, empresa: 'EMP_DEMOTHGE_STOR01',
  passos: [
    { ir: '/financeiro/cobranca', espera: 14000, titulo: 'Central de cobrança', texto: 'x', fala: 'x', marcar: [] },
    { ir: '/whatsapp/trazer-de-volta', espera: 10000, titulo: 'Trazer de volta', texto: 'x', fala: 'x', marcar: [] },
  ],
};
