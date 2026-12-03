// WhatsApp/CRM e relatórios de consultoria (Demonstração, só leitura, valores e nomes fictícios). Saída: .limpo/tv-whats/passo-N.png
// 1 cobrança · 2 CRM · 3 avaliações · 4 curva ABC
module.exports = {
  id: 'tv-whats', titulo: 'Prints do vídeo de TV: WhatsApp, CRM e relatórios', empresa: 'EMP_DEMOTHGE_STOR01',
  passos: [
    { ir: '/financeiro/cobranca', espera: 20000, titulo: 'cobranca' },
    { ir: '/relatorios/crm', espera: 20000, titulo: 'crm' },
    { ir: '/whatsapp/avaliacoes', espera: 16000, titulo: 'avaliacoes' },
    { ir: '/relatorios/vendas/curva-abc', espera: 18000, titulo: 'curva-abc' },
  ],
};
