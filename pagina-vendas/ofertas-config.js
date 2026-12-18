// Preencha aceitar com a URL de pagamento de cada oferta para ativar o botão.
const destinosOfertas = {
  jornada: {
    aceitar: null,
    recusar: '/downsell-jornada.html',
  },
  downsell: {
    aceitar: null,
    recusar: '/upsell-plus.html',
  },
  plus: {
    aceitar: null,
    recusar: '/conclusao-ofertas.html',
  },
};

for (const link of document.querySelectorAll('[data-destination]')) {
  const [oferta, acao] = link.dataset.destination.split('.');
  const destino = destinosOfertas[oferta]?.[acao];
  if (!destino) continue;
  link.href = destino;
  link.removeAttribute('aria-disabled');
}
