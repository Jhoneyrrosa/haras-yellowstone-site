/* Haras Yellowstone - comportamento do site
   1. Abertura: o Y marcado a ferro em brasa vira janela para o vídeo
   2. Amazona e cavaleiro que acompanham a rolagem e param ao lado da logo do rodapé
   3. Menu, dúvidas, galeria, mapa e entradas das seções */
(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const raiz = document.documentElement;
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
  const suave = t => t * t * (3 - 2 * t);
  const ss = (a, b, v) => suave(clamp((v - a) / (b - a), 0, 1));
  const lerp = (a, b, t) => a + (b - a) * t;
  if (!calmo) raiz.classList.add('anim');

  /* Contorno do Y da logo (traçado da própria arte do haras), em unidades da altura do Y */
  const Y = {"pts":[[0.5127,-0.4898],[0.4873,-0.4949],[0.4415,-0.4949],[0.4135,-0.5],[0.3499,-0.4924],[0.3117,-0.4771],[0.2837,-0.4491],[0.2405,-0.3931],[-0.0013,-0.0547],[-0.0064,-0.0547],[-0.014,-0.0623],[-0.2226,-0.3651],[-0.3041,-0.472],[-0.3244,-0.4847],[-0.3473,-0.4924],[-0.3626,-0.4924],[-0.3804,-0.4975],[-0.4491,-0.4975],[-0.5051,-0.4898],[-0.5204,-0.4796],[-0.5687,-0.3855],[-0.584,-0.3422],[-0.5712,-0.3422],[-0.528,-0.3626],[-0.4822,-0.3728],[-0.4771,-0.3804],[-0.4669,-0.3753],[-0.4186,-0.3728],[-0.3957,-0.3626],[-0.3779,-0.3499],[-0.327,-0.2913],[-0.2506,-0.1845],[-0.0802,0.07],[-0.07,0.0929],[-0.07,0.3779],[-0.0776,0.3855],[-0.0903,0.3855],[-0.1056,0.3804],[-0.1132,0.383],[-0.1438,0.3728],[-0.1565,0.3728],[-0.1641,0.3677],[-0.2379,0.3448],[-0.2863,0.3219],[-0.3015,0.3193],[-0.3193,0.3372],[-0.3499,0.3906],[-0.3524,0.4084],[-0.3473,0.4135],[-0.299,0.4364],[-0.215,0.4669],[-0.1081,0.4924],[-0.0394,0.5],[0.0318,0.5],[0.0344,0.4975],[0.0852,0.4949],[0.1565,0.4822],[0.2455,0.4567],[0.3219,0.4262],[0.3448,0.4135],[0.3473,0.3982],[0.3066,0.327],[0.299,0.3219],[0.2761,0.3244],[0.2557,0.3372],[0.2176,0.3473],[0.1845,0.3626],[0.1361,0.3728],[0.1285,0.3779],[0.1132,0.3779],[0.1056,0.383],[0.098,0.3804],[0.0802,0.3855],[0.0674,0.3855],[0.0598,0.3779],[0.0573,0.098],[0.0623,0.0802],[0.2277,-0.1641],[0.2455,-0.1845],[0.3321,-0.3066],[0.3728,-0.3499],[0.4059,-0.3702],[0.4262,-0.3753],[0.444,-0.3753],[0.4491,-0.3804],[0.4567,-0.3753],[0.5076,-0.3702],[0.5382,-0.3601],[0.5712,-0.3422],[0.584,-0.3448],[0.5585,-0.4084],[0.5229,-0.4796]],"w":1.1679,"j":[0.0013,0.0242]};

  /* ---------- 1. Abertura ---------- */
  const hero = $('.hero');
  if (hero) {
    const palco = $('.hero__palco', hero), video = $('.hero__video', hero);
    const largo = matchMedia('(min-aspect-ratio: 1/1)');
    const trocaVideo = () => {
      const n = largo.matches ? 'computador' : 'celular';
      if (video.dataset.v === n) return;
      video.dataset.v = n;
      video.poster = `assets/img/capa-${n}.jpg`;
      video.src = `assets/video/home-${n}.mp4`;
      const p = video.play(); if (p) p.catch(() => {});
    };
    trocaVideo();
    largo.addEventListener('change', trocaVideo);

    if (!calmo) {
      const cv = $('#marca'), ctx = cv.getContext('2d');
      const ass = $('.hero__assinatura', hero), cont = $('.hero__conteudo', hero), casal = $('.hero__casal', hero);
      const dica = $('.hero__dica', hero), sombra = $('.hero__sombra', hero);
      const path = new Path2D();
      Y.pts.forEach((q, i) => (i ? path.lineTo(q[0], q[1]) : path.moveTo(q[0], q[1])));
      path.closePath();

      let W = 0, H = 0, dpr = 1, base = 0, pat = null;
      const couro = new Image();
      couro.onload = () => { pat = ctx.createPattern(couro, 'repeat'); };
      couro.src = 'assets/img/couro.jpg';
      const fumo = document.createElement('canvas'); fumo.width = fumo.height = 128;
      { const g = fumo.getContext('2d'), r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
        r.addColorStop(0, 'rgba(200,180,160,.55)'); r.addColorStop(1, 'rgba(200,180,160,0)');
        g.fillStyle = r; g.fillRect(0, 0, 128, 128); }

      const mede = () => {
        W = palco.clientWidth; H = palco.clientHeight;
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
        base = Math.min(W * 0.42, H * 0.3);
        ass.style.width = Math.min(base * 2.02, W * 0.88) + 'px';
        ass.style.top = (H * 0.4 + base * 0.66) + 'px';
      };
      mede();
      addEventListener('resize', mede);

      const CORES = [[46, 30, 20], [120, 26, 8], [235, 92, 20], [255, 172, 62], [255, 228, 164]], OURO = [227, 168, 58];
      const cor = h => { const x = clamp(h, 0, 1) * 4, i = Math.min(3, x | 0), f = x - i; return CORES[i].map((c, k) => c + (CORES[i + 1][k] - c) * f); };
      const mix = (a, b, t) => a.map((c, k) => c + (b[k] - c) * t);
      const rgb = c => `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`;

      const progresso = () => { const d = hero.offsetHeight - H; return d > 0 ? clamp(-hero.getBoundingClientRect().top / d, 0, 1) : 0; };
      let p = progresso(), t0 = performance.now(), ult = t0, visivel = true, emite = 0, fuma = 0;
      if (p > 0.05) t0 = -1e7; /* abriu a página já rolada: pula a abertura */
      const fagulhas = [], fumaca = [];
      new IntersectionObserver(e => { visivel = e[0].isIntersecting; }).observe(hero);

      const quadro = now => {
        requestAnimationFrame(quadro);
        if (!visivel) return;
        const dt = clamp((now - ult) / 16.7, 0.2, 3); ult = now;
        const alvo = progresso();
        p += (alvo - p) * Math.min(1, 0.18 * dt); if (Math.abs(alvo - p) < 0.0004) p = alvo;
        const calor = clamp((now - t0) / 3000, 0, 1);

        /* camadas de texto e vídeo */
        const veu = 1 - ss(0.4, 0.68, p), entra = ss(0.55, 0.76, p), par = ss(0.62, 0.86, p);
        ass.style.opacity = ss(0.7, 1, calor) * (1 - ss(0.02, 0.16, p));
        dica.style.opacity = ss(0.9, 1, calor) * (1 - ss(0.02, 0.12, p));
        cont.style.opacity = entra;
        cont.style.transform = `translate3d(0,${(1 - entra) * 28}px,0)`;
        cont.style.pointerEvents = entra > 0.6 ? 'auto' : 'none';
        casal.style.opacity = par;
        casal.style.transform = `translate3d(0,${(1 - par) * 44}px,0)`;
        sombra.style.opacity = ss(0.45, 0.76, p);
        video.style.transform = `scale(${1.14 - 0.14 * ss(0, 0.7, p)})`;
        raiz.classList.toggle('abertura', p < 0.6);

        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, cv.width, cv.height);
        if (veu < 0.004) return;

        /* posição do Y: cresce a partir do encontro das hastes até a câmera atravessar */
        const z = 1 + Math.pow(clamp(p / 0.7, 0, 1), 2.3) * 26, s = base * z;
        const k = ss(0, 0.6, p), ax = lerp(W / 2 + Y.j[0] * base, W / 2, k), ay = lerp(H * 0.4 + Y.j[1] * base, H / 2, k);
        const tx = ax - Y.j[0] * s, ty = ay - Y.j[1] * s;
        const sobe = ss(0.08, 0.6, calor), abre = ss(0.5, 0.93, calor), esfria = ss(0.86, 1, calor);
        const pisca = 0.86 + 0.14 * Math.sin(now * 0.013) + 0.06 * Math.sin(now * 0.041);

        /* couro */
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.globalAlpha = veu;
        ctx.fillStyle = pat || '#0d0906'; ctx.fillRect(0, 0, W, H);
        const vg = ctx.createRadialGradient(W / 2, H * 0.4, Math.min(W, H) * 0.12, W / 2, H * 0.45, Math.max(W, H) * 0.78);
        vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.78)');
        ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);

        /* clarão do ferro quente no couro */
        if (sobe > 0) {
          ctx.globalCompositeOperation = 'lighter';
          const a = 0.36 * sobe * (1 - 0.6 * esfria) * pisca * veu;
          const hg = ctx.createRadialGradient(ax, ay, 0, ax, ay, s * 0.95);
          hg.addColorStop(0, `rgba(255,120,30,${a})`); hg.addColorStop(1, 'rgba(255,90,10,0)');
          ctx.globalAlpha = 1; ctx.fillStyle = hg; ctx.fillRect(0, 0, W, H);
          ctx.globalCompositeOperation = 'source-over';
        }

        ctx.setTransform(dpr * s, 0, 0, dpr * s, dpr * tx, dpr * ty);
        /* ferro em brasa, antes de queimar o couro */
        if (abre < 1 && sobe > 0) { ctx.globalAlpha = veu * (1 - abre) * sobe * 0.92; ctx.fillStyle = rgb(cor(sobe * 0.82)); ctx.fill(path); }
        /* o couro queima e o Y vira janela para o vídeo */
        if (abre > 0) { ctx.globalCompositeOperation = 'destination-out'; ctx.globalAlpha = abre; ctx.fillStyle = '#000'; ctx.fill(path); ctx.globalCompositeOperation = 'source-over'; }
        /* contorno incandescente que esfria até o dourado da logo */
        const c = rgb(mix(cor(sobe), OURO, esfria)), brilho = sobe * (1 - 0.55 * esfria) * pisca;
        ctx.lineJoin = 'round'; ctx.strokeStyle = c;
        ctx.globalCompositeOperation = 'lighter';
        for (const [w, a] of [[18, 0.07], [9, 0.16], [4.5, 0.3]]) { ctx.globalAlpha = a * brilho * veu; ctx.lineWidth = w / s; ctx.stroke(path); }
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = veu * (0.22 + 0.78 * sobe); ctx.lineWidth = 2.2 / s; ctx.stroke(path);

        /* fagulhas e fumaça saindo do contorno */
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const ponto = () => { const i = (Math.random() * Y.pts.length) | 0, a = Y.pts[i], b = Y.pts[(i + 1) % Y.pts.length], f = Math.random(); return [tx + (a[0] + (b[0] - a[0]) * f) * s, ty + (a[1] + (b[1] - a[1]) * f) * s]; };
        const taxa = calor > 0.12 && calor < 0.98 ? 0.4 + 3.4 * Math.sin(Math.PI * ss(0.12, 0.98, calor)) : (veu > 0.5 ? 0.2 : 0);
        emite += taxa * dt;
        while (emite >= 1 && fagulhas.length < 170) { emite--; const q = ponto(); fagulhas.push({ x: q[0], y: q[1], vx: (Math.random() - 0.5) * 1.9, vy: -(0.5 + Math.random() * 2.5), l: 0, m: 36 + Math.random() * 64, r: 0.7 + Math.random() * 1.5 }); }
        if (calor > 0.4 && calor < 1) { fuma += 0.16 * dt; while (fuma >= 1) { fuma--; const q = ponto(); fumaca.push({ x: q[0], y: q[1], vx: (Math.random() - 0.5) * 0.5, vy: -(0.35 + Math.random() * 0.5), l: 0, m: 110 + Math.random() * 70, r: 16 + Math.random() * 18 }); } }
        for (let i = fumaca.length - 1; i >= 0; i--) {
          const q = fumaca[i]; q.l += dt; if (q.l > q.m) { fumaca.splice(i, 1); continue; }
          q.x += q.vx * dt; q.y += q.vy * dt; const t = q.l / q.m, r = q.r * (1 + t * 2.6);
          ctx.globalAlpha = 0.16 * Math.sin(Math.PI * t) * veu; ctx.drawImage(fumo, q.x - r, q.y - r, r * 2, r * 2);
        }
        ctx.globalCompositeOperation = 'lighter';
        for (let i = fagulhas.length - 1; i >= 0; i--) {
          const q = fagulhas[i]; q.l += dt; if (q.l > q.m) { fagulhas.splice(i, 1); continue; }
          q.vy += 0.018 * dt; q.vx += (Math.random() - 0.5) * 0.09 * dt; q.x += q.vx * dt; q.y += q.vy * dt;
          const a = 1 - q.l / q.m;
          ctx.globalAlpha = a * veu; ctx.fillStyle = a > 0.6 ? '#ffe6a8' : a > 0.3 ? '#ffb23e' : '#ff6a1a';
          ctx.beginPath(); ctx.arc(q.x, q.y, q.r * (0.6 + 0.4 * a), 0, 6.283); ctx.fill();
        }
        ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
      };
      requestAnimationFrame(quadro);
    }
  }

  /* ---------- 2. Amazona e cavaleiro acompanhando a rolagem ---------- */
  const trilha = $('.trilha'), marcaRodape = $('.rodape__marca');
  if (trilha && marcaRodape && !calmo) {
    /* ela desce pela esquerda, ele pela direita; nas pistas (faixas sem texto) os dois cruzam o site
       e trocam de lado; no fim param um de cada lado da logo do rodapé */
    const pares = ['ela', 'ele'].map((n, j) => {
      const el = $('.trilha__cavalo--' + n, trilha);
      return { el, i: el.firstElementChild, lado: j ? 1 : -1, segue: j ? 0.065 : 0.09, base: j ? 0.27 : 0.2, x: 0, y: 0, puxa: 0 };
    });
    const pistas = $$('.pista').map((el, k) => ({
      el, k, tipo: el.dataset.pista, chave: '', cam: null, u: 0, vis: false,
      cav: $$('.trilha__cavalo', el).map(c => ({ el: c, i: c.firstElementChild })),
      s: [0, 0], preso: [false, false], dir: [1, 1]
    }));

    /* caminho de cada pista, amostrado a cada ~3px (ida da esquerda para a direita; a volta é espelhada).
       c = para onde o cavalo aponta (1 direita, -1 esquerda, valores no meio = virando); far = lado de trás do tambor */
    const monta = (p, W, H, cw, borda) => {
      const G = H * 0.8, x0 = borda + cw / 2, x1 = W - x0, pts = [];
      const reta = (ax, ay, bx, by) => {
        const n = Math.max(2, Math.ceil(Math.hypot(bx - ax, by - ay) / 3));
        for (let i = pts.length ? 1 : 0; i <= n; i++) pts.push({ x: lerp(ax, bx, i / n), y: lerp(ay, by, i / n), far: 0, c: 1, giro: 0 });
      };
      if (p.tipo === 'tambores') {
        const rx = cw * 0.6, ry = cw * 0.2, xa = Math.max(W * 0.24, x0 + rx * 2.25);
        const bs = [[xa, G], [W / 2, G - cw * 0.34], [W - xa, G]];
        let px = x0, py = G;
        bs.forEach(([bx, by], n) => {
          reta(px, py, bx, by);
          const m = Math.ceil(2 * Math.PI * rx / 3);
          for (let i = 1; i <= m; i++) {
            const a = 2 * Math.PI * i / m, co = Math.cos(a);
            pts.push({ x: bx + rx * Math.sin(a), y: by - ry + ry * co, far: (1 - co) / 2, c: co, giro: 1 });
          }
          px = bx; py = by;
          const t = $$('.tambor', p.el)[n];
          if (t) t.style.transform = `translate(${(bx - cw * 0.135).toFixed(1)}px,${(by - ry + cw * 0.05 - cw * 0.4).toFixed(1)}px)`;
        });
        reta(px, py, x1, G);
      } else {
        const L = cw * 1.9, alto = cw * 0.46, obs = [W * 0.3, W * 0.7];
        const n = Math.ceil((x1 - x0) / 3);
        for (let i = 0; i <= n; i++) {
          const x = lerp(x0, x1, i / n); let y = G;
          obs.forEach(o => { const t = (x - (o - L / 2)) / L; if (t > 0 && t < 1) y = G - alto * 4 * t * (1 - t); });
          pts.push({ x, y, far: 0, c: 1, giro: 0 });
        }
        obs.forEach((o, n) => { const e = $$('.salto', p.el)[n]; if (e) e.style.transform = `translate(${(o - cw * 0.25).toFixed(1)}px,${(G + 2 - cw * 0.444).toFixed(1)}px)`; });
      }
      const d = [0];
      for (let i = 1; i < pts.length; i++) d.push(d[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
      pts.forEach((q, i) => {
        const a = pts[Math.max(0, i - 2)], b = pts[Math.min(pts.length - 1, i + 2)];
        q.a = q.giro ? 0 : Math.atan2(b.y - a.y, Math.abs(b.x - a.x) || 1) * 57.3 * 0.55;
      });
      p.cam = { p: pts, d, L: d[d.length - 1], W };
    };
    const ponto = (cam, s, esp) => {
      const alvo = s * cam.L, d = cam.d; let lo = 0, hi = d.length - 1;
      while (hi - lo > 1) { const m = (lo + hi) >> 1; if (d[m] <= alvo) lo = m; else hi = m; }
      const A = cam.p[lo], B = cam.p[hi], t = clamp((alvo - d[lo]) / ((d[hi] - d[lo]) || 1), 0, 1), x = lerp(A.x, B.x, t);
      return { x: esp ? cam.W - x : x, y: lerp(A.y, B.y, t), far: lerp(A.far, B.far, t), c: lerp(A.c, B.c, t) * (esp ? -1 : 1), a: lerp(A.a, B.a, t) * (esp ? -1 : 1) };
    };

    let antes = scrollY, vel = 0, pronto = false, mexeu = 0, chega = 0, cwAtual = 0;
    const passo = now => {
      requestAnimationFrame(passo);
      const w = innerWidth, h = innerHeight, sy = scrollY, bruto = sy - antes; antes = sy;
      vel += (bruto - vel) * 0.18;
      const max = raiz.scrollHeight - h, prog = max > 0 ? clamp(sy / max, 0, 1) : 0;
      const inicio = hero ? hero.offsetHeight - h * 0.5 : 0;
      const folga = (w - 1180) / 2, larga = folga >= 100;
      const cw = larga ? clamp(folga - 30, 76, 132) : w >= 700 ? 66 : 56, ch = cw * 0.8;
      if (cw !== cwAtual) { cwAtual = cw; raiz.style.setProperty('--cw', cw + 'px'); }
      const borda = larga ? Math.max(4, folga - cw - 22) : 2;
      const r = marcaRodape.getBoundingClientRect();
      chega += ((r.top < h * 0.8 && r.bottom > 0 ? 1 : 0) - chega) * 0.07;
      const e = suave(clamp(chega, 0, 1));
      const andando = Math.abs(vel) > 0.45; if (andando) mexeu = now;
      const some = !larga && now - mexeu > 1100 && e < 0.5;
      trilha.style.opacity = sy > inicio && !some ? 1 : 0;

      pistas.forEach(p => {
        const pr = p.r = p.el.getBoundingClientRect(), chave = pr.width + '|' + pr.height + '|' + cw + '|' + borda;
        if (chave !== p.chave) { p.chave = chave; monta(p, pr.width, pr.height, cw, borda); }
        p.vis = pr.bottom > 0 && pr.top < h;
        p.u = clamp((h * 0.86 - (pr.top + pr.height / 2)) / (h * 0.6), 0, 1);
      });

      pares.forEach((q, j) => {
        /* quem já cruzou uma pista está do outro lado */
        const trocas = pistas.reduce((n, p) => n + (p.s[j] >= 0.5 ? 1 : 0), 0);
        const lado = trocas % 2 ? -q.lado : q.lado;
        q.puxa += (clamp(vel * 9, -h * 0.2, h * 0.2) - q.puxa) * (Math.abs(vel) < 0.6 ? 0.03 : q.segue);
        let tx = lado < 0 ? borda : w - borda - cw;
        let ty = (q.base + 0.44 * prog) * h + q.puxa;
        if (lado > 0 && !larga) ty = Math.min(ty, h - ch - 92); /* não passa por cima do botão do WhatsApp */
        if (e > 0.001) {
          tx = lerp(tx, lado < 0 ? Math.max(2, r.left - cw * 0.98) : Math.min(w - cw - 2, r.right - cw * 0.02), e);
          ty = lerp(ty, r.top + r.height * 0.56 - ch / 2, e);
        }
        let firme = 0.14, naPista = false;
        pistas.forEach(p => {
          const c = p.cav[j], esp = q.lado * (p.k % 2 ? -1 : 1) > 0; /* entra pela direita */
          if (!p.vis) { p.s[j] = p.r.bottom <= 0 ? 1 : 0; if (p.preso[j]) { p.preso[j] = false; c.el.style.opacity = 0; } return; }
          const sT = clamp(p.u * 1.22 - (j ? 0.22 : 0), 0, 1);
          if (p.preso[j]) {
            const lim = cw * 0.42 / p.cam.L, ds = clamp((sT - p.s[j]) * 0.16, -lim, lim);
            if (Math.abs(ds) > 0.0004) p.dir[j] = ds > 0 ? 1 : -1;
            p.s[j] += ds;
          } else { p.s[j] = sT; p.dir[j] = 1; }
          const P = ponto(p.cam, p.s[j], esp);
          const vx = p.r.left + P.x - cw / 2, vy = p.r.top + P.y - ch * 0.92;
          if (p.preso[j] && !(vy > 24 && vy < h - 2)) { p.preso[j] = false; q.x = vx; q.y = vy; }
          else if (!p.preso[j]) {
            /* vai ao encontro da pista e entra nela quando chega perto */
            tx = vx; ty = clamp(vy, 30, h - ch * 0.5); firme = 0.26;
            const dentro = vy > 34 && vy < h - ch * 0.4;
            if (dentro && (!pronto || Math.hypot(q.x - vx, q.y - vy) < cw * 0.5 + Math.abs(vel) * 4)) p.preso[j] = true;
          }
          c.el.style.opacity = p.preso[j] ? 1 : 0;
          if (p.preso[j]) {
            naPista = true;
            /* parado numa ponta, fica virado para dentro do site */
            const v = p.s[j] > 0.995 ? -P.c : p.s[j] < 0.005 ? P.c : P.c * p.dir[j], sx = (v < 0 ? -1 : 1) * clamp(Math.abs(v) * 2.4, 0.2, 1);
            c.el.style.transform = `translate3d(${(P.x - cw / 2).toFixed(1)}px,${(P.y - ch * 0.92).toFixed(1)}px,0) rotate(${P.a.toFixed(1)}deg) scale(${(1 - 0.14 * P.far).toFixed(3)})`;
            c.i.style.transform = `scaleX(${sx.toFixed(3)})`;
            c.el.style.zIndex = P.far > 0.5 ? 1 : 3;
            c.el.classList.toggle('is-galope', andando || Math.abs(sT - p.s[j]) > 0.003);
          }
        });
        if (!pronto) { q.x = tx; q.y = ty; }
        q.x += (tx - q.x) * firme; q.y += (ty - q.y) * firme;
        q.el.style.transform = `translate3d(${q.x.toFixed(1)}px,${q.y.toFixed(1)}px,0)`;
        q.i.style.transform = `scaleX(${lado < 0 ? 1 : -1})`;
        q.el.style.opacity = naPista ? 0 : 1;
        q.el.classList.toggle('is-galope', andando);
      });
      pronto = true;
    };
    requestAnimationFrame(passo);
  }

  /* ---------- 3. Interface ---------- */
  /* cabeçalho sólido depois da abertura */
  const topo = $('.topo');
  const solido = () => {
    topo.classList.toggle('topo--solido', scrollY > (hero ? hero.offsetHeight - innerHeight * 0.9 : 40));
    raiz.classList.toggle('no-palco', !!hero && scrollY < hero.offsetHeight - innerHeight * 0.45);
  };
  addEventListener('scroll', solido, { passive: true }); solido();

  /* menu do celular */
  const botaoMenu = $('.topo__menu');
  const fechaMenu = () => { raiz.classList.remove('menu-aberto'); botaoMenu.setAttribute('aria-expanded', 'false'); botaoMenu.setAttribute('aria-label', 'Abrir menu'); };
  botaoMenu.addEventListener('click', () => {
    const abre = !raiz.classList.contains('menu-aberto');
    raiz.classList.toggle('menu-aberto', abre);
    botaoMenu.setAttribute('aria-expanded', String(abre));
    botaoMenu.setAttribute('aria-label', abre ? 'Fechar menu' : 'Abrir menu');
  });
  $$('.topo__nav a').forEach(a => a.addEventListener('click', fechaMenu));
  addEventListener('keydown', e => { if (e.key === 'Escape') fechaMenu(); });

  /* dúvidas por assunto */
  const abas = $$('.faq [role="tab"]'), paineis = $$('.faq__painel');
  const mostra = i => {
    abas.forEach((a, k) => { a.setAttribute('aria-selected', String(k === i)); a.tabIndex = k === i ? 0 : -1; });
    paineis.forEach((pn, k) => { pn.hidden = k !== i; });
  };
  if (abas.length) {
    $('.faq').classList.add('faq--abas');
    abas.forEach((a, i) => {
      a.addEventListener('click', () => mostra(i));
      a.addEventListener('keydown', e => {
        const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return;
        const n = (i + d + abas.length) % abas.length; mostra(n); abas[n].focus();
      });
    });
    mostra(0);
  }

  /* galeria: setas e teclado */
  const trilho = $('.galeria__trilho');
  if (trilho) {
    const anda = d => trilho.scrollBy({ left: d * Math.min(trilho.clientWidth * 0.8, 360), behavior: calmo ? 'auto' : 'smooth' });
    $$('[data-galeria]').forEach(b => b.addEventListener('click', () => anda(+b.dataset.galeria)));
    trilho.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); anda(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); anda(-1); } });
  }

  /* mapa de verdade só fora de quadros incorporados (onde o Google Maps é bloqueado) */
  const mapa = $('#mapa');
  let emQuadro = true; try { emQuadro = window.self !== window.top; } catch (e) {}
  if (mapa && !emQuadro) {
    const carrega = () => {
      const f = document.createElement('iframe');
      f.title = 'Mapa: Haras Yellowstone, Senador Canedo – GO';
      f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade';
      f.src = 'https://www.google.com/maps?q=Haras+Yellowstone+Senador+Canedo+GO&z=12&output=embed';
      f.addEventListener('load', () => mapa.classList.add('mapa--vivo'));
      mapa.prepend(f);
    };
    new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); carrega(); } }, { rootMargin: '600px' }).observe(mapa);
  }

  /* entradas das seções */
  const revs = $$('.rev');
  if (calmo || !('IntersectionObserver' in window)) revs.forEach(e => e.classList.add('is-in'));
  else {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revs.forEach(e => io.observe(e));
  }

  const ano = $('#ano'); if (ano) ano.textContent = new Date().getFullYear();
})();
