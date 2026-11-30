
const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navigation');

if (menuToggle && navigation) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', isOpen);
    menuToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
    menuToggle.textContent = isOpen ? '×' : '☰';
  });

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navigation.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Abrir menu');
      menuToggle.textContent = '☰';
    });
  });
}

document.querySelector('#current-year').textContent = new Date().getFullYear();

const buyLink = document.querySelector('.buy-link');
const purchaseUrl = 'https://sun.eduzz.com/47anlhuv?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAb21jcAV6pJRleHRuA2FlbQIxMQBwZG9mAnNydGMGYXBwX2lkDzU2NzA2NzM0MzM1MjQyNwABp_pz9n6EC8brT_83OKvyGGRNcNRiRjcd6BhlhzO-ivpt6PCaAuy1GCUYHX5U_aem_iH_-tdG4HuPkBavadOAm9Q&utm_id=97760_v0_s00_e0_tv3';

if (buyLink) {
  if (purchaseUrl.trim()) {
    buyLink.href = purchaseUrl;
  } else {
    buyLink.addEventListener('click', (event) => {
      event.preventDefault();
      alert('O link de compra será disponibilizado em breve.');
    });
  }
}
