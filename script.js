// script.js — links do WhatsApp, ano do rodapé e acordeões
import { CONFIG } from './config.js';

const linkWhatsapp = () =>
  `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(CONFIG.mensagem)}`;

function preencherDados() {
  if (!/^\d{12,13}$/.test(CONFIG.whatsapp)) {
    console.warn('config.js: preencha o WhatsApp só com dígitos (55 + DDD + número).');
  }
  document.querySelectorAll('[data-whatsapp]').forEach((a) => { a.href = linkWhatsapp(); });
  document.querySelectorAll('[data-instagram]').forEach((a) => { a.href = `https://instagram.com/${CONFIG.instagram}`; });
  document.querySelectorAll('[data-oab]').forEach((el) => {
    if (CONFIG.oab) el.textContent = CONFIG.oab;
    else el.hidden = true;
  });
  const ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();
}

// só um acordeão aberto por vez
function ligarAcordeoes() {
  const botoes = document.querySelectorAll('.item[data-alvo]');
  botoes.forEach((botao) => {
    const painel = document.getElementById(`${botao.dataset.alvo}-painel`);
    if (!painel) return;
    botao.addEventListener('click', () => {
      const aberto = botao.getAttribute('aria-expanded') === 'true';
      botoes.forEach((outro) => {
        outro.setAttribute('aria-expanded', 'false');
        document.getElementById(`${outro.dataset.alvo}-painel`)?.classList.remove('aberto');
      });
      botao.setAttribute('aria-expanded', String(!aberto));
      painel.classList.toggle('aberto', !aberto);
    });
  });
}

preencherDados();
ligarAcordeoes();
