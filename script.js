function tentarFallbackLogo(imgElement) {
  if (!imgElement) return;

  const listaFallbacks = (imgElement.dataset.fallbacks || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

  const indiceAtual = Number(imgElement.dataset.fallbackIndex || '0');

  if (indiceAtual < listaFallbacks.length) {
    imgElement.dataset.fallbackIndex = String(indiceAtual + 1);
    imgElement.src = listaFallbacks[indiceAtual];
    return;
  }

  imgElement.classList.add('ocultar');
  imgElement.classList.add('logo-img--oculta');

  if (imgElement.id === 'qrcode-img') {
    const avisoQr = document.getElementById('qrcode-aviso');
    if (avisoQr) avisoQr.hidden = false;
  }
}

const fogosCanvas = document.getElementById('fogos-canvas');
const btnDispararFogos = document.getElementById('btn-disparar-fogos');
const ctxFogos = fogosCanvas ? fogosCanvas.getContext('2d') : null;
const particulasFogos = [];
const coresFogos = ['#ffd13b', '#5ec2ff', '#5ce69b', '#ff9254', '#ffffff'];

function ajustarTamanhoFogosCanvas() {
  if (!fogosCanvas) return;
  const pai = fogosCanvas.parentElement;
  fogosCanvas.width = pai ? pai.clientWidth : window.innerWidth;
  fogosCanvas.height = pai ? pai.clientHeight : 420;
}

function criarExplosaoFogos(origemX, origemY) {
  if (!ctxFogos) return;
  const totalParticulas = 36;
  for (let i = 0; i < totalParticulas; i += 1) {
    const angulo = (Math.PI * 2 * i) / totalParticulas + (Math.random() - 0.5) * 0.2;
    const velocidade = 1.6 + Math.random() * 3.8;
    particulasFogos.push({
      x: origemX,
      y: origemY,
      vx: Math.cos(angulo) * velocidade,
      vy: Math.sin(angulo) * velocidade,
      alfa: 1,
      decadencia: 0.014 + Math.random() * 0.015,
      cor: coresFogos[Math.floor(Math.random() * coresFogos.length)],
      raio: 2 + Math.random() * 2.2,
    });
  }
}

function dispararSalvaFogos() {
  if (!fogosCanvas) return;
  ajustarTamanhoFogosCanvas();
  for (let i = 0; i < 4; i += 1) {
    const x = fogosCanvas.width * (0.2 + Math.random() * 0.6);
    const y = fogosCanvas.height * (0.18 + Math.random() * 0.45);
    setTimeout(() => criarExplosaoFogos(x, y), i * 160);
  }
}

function atualizarFogos() {
  if (ctxFogos && fogosCanvas) {
    ctxFogos.clearRect(0, 0, fogosCanvas.width, fogosCanvas.height);
    for (let i = particulasFogos.length - 1; i >= 0; i -= 1) {
      const p = particulasFogos[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.045;
      p.alfa -= p.decadencia;

      if (p.alfa <= 0) {
        particulasFogos.splice(i, 1);
        continue;
      }

      ctxFogos.save();
      ctxFogos.globalAlpha = Math.max(0, p.alfa);
      ctxFogos.fillStyle = p.cor;
      ctxFogos.beginPath();
      ctxFogos.arc(p.x, p.y, p.raio, 0, Math.PI * 2);
      ctxFogos.fill();
      ctxFogos.restore();
    }
  }
  requestAnimationFrame(atualizarFogos);
}

if (btnDispararFogos) {
  btnDispararFogos.addEventListener('click', dispararSalvaFogos);
}

window.addEventListener('resize', () => {
  ajustarTamanhoFogosCanvas();
});

ajustarTamanhoFogosCanvas();
requestAnimationFrame(atualizarFogos);