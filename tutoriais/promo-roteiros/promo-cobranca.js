// Prints LIMPOS (sem bolinhas) para a propaganda de cobrança + trazer cliente de volta. Só leitura, Demonstração.
module.exports = {
  id: 'promo-cobranca', ordem: 999, grupo: 'Propaganda', titulo: 'Promo cobrança', resumo: 'prints limpos', fala: '',
  gravaDados: false, empresa: 'EMP_DEMOTHGE_STOR01',
  passos: [
    { ir: '/financeiro/cobranca', espera: 12000, titulo: 'Central de cobrança', texto: 'x', fala: 'x', marcar: [] },
    { ir: '/whatsapp/trazer-de-volta', espera: 9000, titulo: 'Trazer de volta', texto: 'x', fala: 'x', marcar: [] },
  ],
};
