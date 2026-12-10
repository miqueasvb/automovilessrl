/* Decoración navideña. Solo se muestra si data/navidad.json dice activo: true. */
(function () {
    "use strict";
    var ROJO = "#b81d2c", ORO = "#e0ac3c";
    function svg(vb, c) { return '<svg viewBox="0 0 ' + vb + '">' + c + '</svg>'; }

    // Adorno colgante: hilo + bola, estrella o campana. "g" lo hace mecer.
    function colgante(x, largo, tipo, color) {
        var f = tipo === "estrella" ? '<path d="M0-15 4-5 15-4 7 3 9 14 0 8-9 14-7 3-15-4-4-5z" fill="' + ORO + '"/>'
            : tipo === "campana" ? '<path d="M-13 9C-7 4-11-13 0-13S7 4 13 9Z" fill="' + ORO + '"/><circle cy="12" r="3.5" fill="' + ROJO + '"/>'
            : '<rect x="-4" y="-17" width="8" height="6" fill="' + ORO + '"/><circle r="13" fill="' + color + '"/><path d="M-12-3Q0 5 12-3" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2.5"/>';
        return '<g class="nv-mece"><path d="M' + x + ' 0V' + largo + '" stroke="#b99655" stroke-width="1.5"/><g transform="translate(' + x + " " + (largo + 14) + ')">' + f + '</g></g>';
    }
    // Esquina de pino con agujas finas y adornos.
    function esquina() {
        var h = "";
        [[200, 26], [170, 70], [90, 100]].forEach(function (r) {
            var i, t, x, y;
            for (i = 1; i <= 22; i++) {
                t = i / 22; x = r[0] * t; y = r[1] * t;
                h += '<path d="M' + x + " " + y + 'l' + (24 - t * 10) + ' ' + (-5 + t * 4) + 'M' + x + " " + y + 'l' + (7 - t * 3) + ' ' + (23 - t * 9) + '" stroke="' + (i % 2 ? "#1d5c3a" : "#2f7d4f") + '" stroke-width="3" stroke-linecap="round"/>';
            }
            h += '<path d="M0 0L' + r[0] + " " + r[1] + '" stroke="#5c3d22" stroke-width="3"/>';
        });
        return svg("220 190", h + colgante(46, 112, "bola", ROJO) + colgante(92, 72, "campana") + colgante(138, 48, "bola", "#e9e4d8"));
    }
    var gorro = svg("60 50", '<path d="M8 36C10 12 30 0 44 8c8 5 10 14 10 22l-9-9 1 17z" fill="' + ROJO + '"/><rect x="3" y="34" width="46" height="12" rx="6" fill="#fff" stroke="#ddd"/><circle cx="53" cy="31" r="7" fill="#fff" stroke="#ddd"/>');
    var arbol = svg("130 165", '<path d="M65 20 94 62H82L108 100H94L122 140H8L36 100H22L48 62H36Z" fill="#1f5c3c" stroke="#c9a45a" stroke-width="1.5"/><path d="M58 140h14v14H58z" fill="#6b4423"/><path d="M65 2l5 12 13 1-10 9 3 13-11-7-11 7 3-13-10-9 13-1z" fill="' + ORO + '"/>' +
        [[60, 50], [76, 74], [52, 86], [68, 104], [40, 118], [90, 122], [62, 130]].map(function (p, i) { return '<circle class="nv-luz" style="animation-delay:' + i * .3 + 's" cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="#ffe29a"/>'; }).join("") +
        '<path d="M6 134h30v30H6z" fill="' + ROJO + '"/><path d="M18 134h6v30h-6zM100 142h6v22h-6z" fill="#f4d58d"/><path d="M92 142h24v22H92z" fill="#8f1521" opacity=".75"/>');

    var css = [
        ".nv{pointer-events:none;line-height:0}",
        ".nv svg{display:block;width:100%;height:auto;overflow:visible}",
        ".nv-cable{position:absolute;top:0;left:0;right:0;height:40px;z-index:9000;overflow:hidden}",
        ".nv-esq{position:absolute;top:0;z-index:9001;width:clamp(76px,11vw,200px)}",
        ".nv-esq.izq{left:0}.nv-esq.der{right:0;transform:scaleX(-1)}",
        ".nv-hilo{position:absolute;top:0;z-index:3;width:clamp(40px,5.5vw,90px)}",
        ".nv-hilo.izq{left:1.5%}.nv-hilo.der{right:1.5%}",
        ".nv-arbol{position:absolute;bottom:0;left:3%;z-index:3;width:clamp(90px,9vw,140px)}",
        ".nv-gorro{position:absolute;z-index:9002;width:34px;transform:rotate(-18deg)}",
        ".nv-nieve{position:fixed;inset:0;overflow:hidden;z-index:8999}",
        ".nv-nieve i{position:absolute;top:-10px;border-radius:50%;background:#fff;box-shadow:0 0 3px #8fb4d9;animation:nv-cae linear infinite}",
        "@keyframes nv-cae{to{transform:translate(30px,105vh)}}",
        ".nv-mece{transform-box:fill-box;transform-origin:top center;animation:nv-mece 4s ease-in-out infinite alternate}",
        ".nv-mece:nth-of-type(even){animation-duration:5.5s}",
        "@keyframes nv-mece{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}",
        ".nv-luz{animation:nv-luz 1.8s infinite alternate}",
        "@keyframes nv-luz{to{opacity:.35}}",
        "@media(max-width:991px){.nv-arbol,.nv-hilo.izq{display:none}.nv-hilo.der{right:0;width:34px}}",
        "@media(prefers-reduced-motion:reduce){.nv-nieve{display:none}.nv-mece,.nv-luz{animation:none}}"
    ].join("");

    function crear(clase, html, padre) {
        var d = document.createElement("div");
        d.className = "nv " + clase;
        d.setAttribute("aria-hidden", "true");
        d.innerHTML = html;
        padre.appendChild(d);
        return d;
    }
    function anclar(el) { if (getComputedStyle(el).position === "static") el.style.position = "relative"; }

    // Cable de luces cálidas en guirnalda, a lo ancho del borde superior.
    function cable() {
        var w = document.documentElement.clientWidth, tramo = 260, h = "", x, i, t;
        for (x = 0; x < w; x += tramo) {
            h += '<path d="M' + x + ' 4Q' + (x + tramo / 2) + ' 40 ' + (x + tramo) + ' 4" fill="none" stroke="#2d4a35" stroke-width="1.5"/>';
            for (i = 1; i < 6; i++) {
                t = i / 6;
                h += '<circle class="nv-luz" style="animation-delay:' + (i % 3) * .5 + 's;filter:drop-shadow(0 0 4px #ffd477)" cx="' + (x + tramo * t) + '" cy="' + (7 + 72 * t * (1 - t)) + '" r="3.5" fill="#ffdf8e"/>';
            }
        }
        return '<svg style="width:' + w + 'px;height:40px">' + h + '</svg>';
    }

    function decorar() {
        var estilo = document.createElement("style");
        estilo.textContent = css;
        document.head.appendChild(estilo);

        var luces = crear("nv-cable", cable(), document.body), espera;
        window.addEventListener("resize", function () {
            clearTimeout(espera);
            espera = setTimeout(function () { luces.innerHTML = cable(); }, 200);
        });
        crear("nv-esq izq", esquina(), document.body);
        crear("nv-esq der", esquina(), document.body);

        var nieve = "", i, t;
        for (i = 0; i < 24; i++) {
            t = 3 + Math.random() * 3;
            nieve += '<i style="left:' + Math.random() * 100 + '%;width:' + t + 'px;height:' + t + 'px;animation-duration:' + (9 + Math.random() * 10) + 's;animation-delay:-' + Math.random() * 18 + 's"></i>';
        }
        crear("nv-nieve", nieve, document.body);

        // Adornos que cuelgan del borde de cada sección, alternando el lado.
        var n = 0;
        document.querySelectorAll(".vehicle_area,.adapt_area,.nosotros_home_area,.catalogo_area,.clientes_area").forEach(function (s) {
            anclar(s);
            var h = n % 2 ? colgante(25, 70, "estrella") + colgante(65, 120, "bola", ROJO) : colgante(25, 110, "bola", ORO) + colgante(65, 60, "campana");
            crear("nv-hilo " + (n++ % 2 ? "izq" : "der"), svg("90 160", h), s);
        });
        var lugar = document.querySelector(".adapt_area,.nosotros_home_area,.clientes_area");
        if (lugar) crear("nv-arbol", arbol, lugar);

        // Gorro apoyado sobre el logo del encabezado.
        var logo = document.querySelector(".main-header-area img");
        if (logo) {
            anclar(logo.parentNode);
            var g = crear("nv-gorro", gorro, logo.parentNode);
            var poner = function () { g.style.left = (logo.offsetLeft - 12) + "px"; g.style.top = (logo.offsetTop - 14) + "px"; };
            poner();
            window.addEventListener("load", poner);
            window.addEventListener("resize", poner);
        }
    }

    fetch("/data/navidad.json?v=" + Date.now(), { cache: "no-store" })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) { if (d && d.activo === true) decorar(); })
        .catch(function () {});
})();
