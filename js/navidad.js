/* Decoración navideña. Solo se muestra si data/navidad.json dice activo: true. */
(function () {
    "use strict";
    // Un único paisaje navideño, integrado como una franja propia (no tapa nada).
    function paisaje() {
        var h = '<defs><linearGradient id="nvc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1626"/><stop offset="1" stop-color="#24506b"/></linearGradient></defs><rect width="1200" height="220" fill="url(#nvc)"/>', i;
        for (i = 0; i < 45; i++) h += '<circle cx="' + (i * 197 % 1200) + '" cy="' + (i * 53 % 105) + '" r="' + (i % 3 ? 1 : 1.8) + '" fill="#fff" opacity=".8"/>';
        h += '<circle cx="870" cy="45" r="20" fill="#ffe9b0"/><path d="M0 150Q180 100 390 145T800 135T1200 130V220H0Z" fill="#9fc0d6"/>';
        function pino(x, y, t) {
            return '<path transform="translate(' + x + ' ' + y + ') scale(' + t + ')" d="M0-80 20-48H11L30-20H19L40 8H-40L-19-20H-30L-11-48H-20Z" fill="#174c36"/>';
        }
        [[40, 160, .9], [95, 170, .6], [250, 150, .7], [300, 165, 1.05], [455, 165, .55], [745, 158, .8], [800, 170, .5], [985, 150, .65], [1130, 160, 1], [1180, 170, .6]].forEach(function (p) { h += pino(p[0], p[1], p[2]); });
        h += '<path d="M0 185Q200 145 450 180T900 172T1200 175V220H0Z" fill="#e8f2f8"/>';
        // Casa iluminada
        h += '<g transform="translate(145 118)"><path d="M0 62V28l35-26 35 26v34z" fill="#8c2f2f"/><path d="M-8 33 35 1l43 32" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="M12 36h14v13H12zM44 36h14v13H44zM29 44h12v18H29z" fill="#ffd77a"/></g>';
        // Árbol central decorado
        h += pino(600, 185, 1.9) + '<path d="M575 88q25 14 42-3M556 126q40 22 79-4M538 170q58 28 122-5" fill="none" stroke="#e8c15a" stroke-width="2.5"/><path d="M600 16l6 13 14 2-10 10 2 14-12-7-12 7 2-14-10-10 14-2z" fill="#ffd23f"/>';
        [[590, 70], [614, 96], [576, 116], [622, 135], [595, 148], [560, 168], [643, 172], [606, 184]].forEach(function (c, n) {
            h += '<circle class="nv-luz" style="animation-delay:' + n * .25 + 's" cx="' + c[0] + '" cy="' + c[1] + '" r="5" fill="' + ["#ff5a5a", "#ffd23f", "#7fd4ff"][n % 3] + '"/>';
        });
        // Auto que lleva su arbolito
        h += '<g transform="translate(655 138)"><path d="M16 18L82 2 74 12 90 13 68 21Z" fill="#2c8a55"/><path d="M4 50V36l18-4 12-12h34l16 13 20 5v12z" fill="#c8102e"/><path d="M37 24h13v10H27zM55 24h12l11 10H55z" fill="#cfe8ff"/><g fill="#222" stroke="#bbb" stroke-width="3"><circle cx="26" cy="51" r="9"/><circle cx="82" cy="51" r="9"/></g></g>';
        return '<svg viewBox="0 0 1200 220" preserveAspectRatio="xMidYMax slice">' + h + '</svg>';
    }
    var css = [
        ".nv{pointer-events:none;line-height:0}",
        ".nv svg{display:block;width:100%}",
        ".nv-paisaje svg{height:clamp(150px,18vw,230px)}",
        ".nv-borde{background:#0c0c0e}.nv-borde svg{height:34px}",
        ".nv-nieve{position:fixed;inset:0;overflow:hidden;z-index:8999}",
        ".nv-nieve i{position:absolute;top:-10px;border-radius:50%;background:#fff;box-shadow:0 0 3px #8fb4d9;animation:nv-cae linear infinite}",
        "@keyframes nv-cae{to{transform:translate(30px,105vh)}}",
        ".nv-luz{animation:nv-luz 1.8s infinite alternate}",
        "@keyframes nv-luz{to{opacity:.35}}",
        ".vehiculo_card{border-top:3px solid #b3202a}",
        "@media(prefers-reduced-motion:reduce){.nv-nieve{display:none}.nv-luz{animation:none}}"
    ].join("");

    function crear(clase, html, padre, antes) {
        var d = document.createElement("div");
        d.className = "nv " + clase;
        d.setAttribute("aria-hidden", "true");
        d.innerHTML = html;
        padre.insertBefore(d, antes || null);
        return d;
    }

    function decorar() {
        var estilo = document.createElement("style");
        estilo.textContent = css;
        document.head.appendChild(estilo);

        var i;
        var nieve = "";
        for (i = 0; i < 16; i++) {
            var t = 3 + Math.random() * 4;
            nieve += '<i style="left:' + Math.random() * 100 + '%;width:' + t + 'px;height:' + t + 'px;animation-duration:' + (9 + Math.random() * 10) + 's;animation-delay:-' + Math.random() * 18 + 's"></i>';
        }
        crear("nv-nieve", nieve, document.body);

        var portada = document.querySelector(".slider_area,.catalogo_hero");
        var pie = document.querySelector("footer");
        if (portada) crear("nv-paisaje", paisaje(), portada.parentNode, portada.nextSibling);
        else if (pie) crear("nv-paisaje", paisaje(), pie.parentNode, pie);
        // Montículo de nieve que une la página con el pie.
        if (pie) crear("nv-borde", '<svg viewBox="0 0 1200 34" preserveAspectRatio="none"><path d="M0 0H1200V10C1050 38 930 4 760 18S470 36 330 16 100 6 0 24Z" fill="#fff"/></svg>', pie.parentNode, pie);
    }

    fetch("/data/navidad.json?v=" + Date.now(), { cache: "no-store" })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) { if (d && d.activo === true) decorar(); })
        .catch(function () {});
})();
