/* Decoración navideña. Solo se muestra si data/navidad.json dice activo: true. */
(function () {
    "use strict";
    function svg(vb, c) { return '<svg viewBox="0 0 ' + vb + '">' + c + '</svg>'; }
    // Rama de pino con tres bolas distintas, solo en la portada.
    function rama() {
        var h = '<path d="M0 4Q90 18 190 45" fill="none" stroke="#6b4423" stroke-width="4"/>', i;
        for (i = 0; i < 17; i++) h += '<path d="M' + i * 11 + ' ' + (6 + i * 2.2) + 'l28 ' + (22 - i) + 'm-28 ' + (i - 22) + 'l26 -9" stroke="' + (i % 2 ? "#1f6b40" : "#2c8a55") + '" stroke-width="6" stroke-linecap="round"/>';
        [[45, 62, 13, "#c8102e"], [95, 92, 17, "#d4a53a"], [145, 68, 10, "#e9eef2"]].forEach(function (c) {
            h += '<g class="nv-bola"><path d="M' + c[0] + ' 20V' + c[1] + '" stroke="#d4a53a"/><circle cx="' + c[0] + '" cy="' + (c[1] + c[2]) + '" r="' + c[2] + '" fill="' + c[3] + '"/></g>';
        });
        return svg("200 130", h);
    }
    // Un adorno distinto para cada sección, sin repetir.
    var adornos = {
        vehicle_area: svg("60 80", '<g fill="#fff" stroke="#9bb4c9"><circle cx="30" cy="60" r="18"/><circle cx="30" cy="31" r="13"/></g><path d="M16 21h28M23 21V7h14v14" stroke="#222" stroke-width="4" fill="#222"/><path d="M18 42q12 6 24 0v7l-6 2 2 12-7-1-1-12q-7 0-12-3z" fill="#c8102e"/><path d="M30 32l14 3-14 2z" fill="#f08a24"/><g fill="#222"><circle cx="25" cy="28" r="2"/><circle cx="35" cy="28" r="2"/><circle cx="30" cy="66" r="2"/></g>'),
        adapt_area: svg("80 70", '<path d="M6 36h40v32H6z" fill="#c8102e"/><path d="M22 36h8v32h-8z" fill="#f4d58d"/><path d="M48 48h28v20H48z" fill="#1f6b40"/><path d="M59 48h6v20h-6z" fill="#fff"/><path d="M26 36C8 34 16 18 26 36 36 18 44 34 26 36M62 48c-12-1-9-13 0 0 9-13 12-1 0 0" fill="none" stroke="#d4a53a" stroke-width="3"/>'),
        nosotros_home_area: svg("70 70", '<circle cx="35" cy="37" r="23" fill="none" stroke="#1f6b40" stroke-width="13"/><circle cx="35" cy="37" r="23" fill="none" stroke="#2c8a55" stroke-width="8" stroke-dasharray="5 6"/><g fill="#c8102e"><circle cx="16" cy="26" r="4"/><circle cx="55" cy="48" r="4"/><circle cx="52" cy="20" r="4"/><path d="M35 58l-14-6v13zM35 58l14-6v13z"/></g>'),
        catalogo_area: svg("60 70", '<path d="M18 64V22a12 12 0 0 1 24 0v6" fill="none" stroke="#eee" stroke-width="10" stroke-linecap="round"/><path d="M18 64V22a12 12 0 0 1 24 0v6" fill="none" stroke="#c8102e" stroke-width="10" stroke-dasharray="6 9"/>'),
        clientes_area: svg("60 70", '<path d="M18 12h24v32q0 8-7 13l-11 8c-12 7-22-9-10-16l4-3z" fill="#c8102e"/><path d="M15 6h30v13H15z" fill="#fff" stroke="#ccc"/><path d="M30 28l3 6 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1z" fill="#f4d58d"/>')
    };
    // Escena del pie: un auto que lleva el arbolito en el techo.
    var escena = svg("600 100", '<path d="M0 92Q150 74 300 90T600 86V100H0Z" fill="#fff"/><circle cx="545" cy="24" r="13" fill="#f4d58d"/><circle cx="552" cy="19" r="12" fill="#0c0c0e"/><path d="M60 88V62l22-18 22 18v26z" fill="#8a2b2b"/><path d="M56 63l26-22 26 22" fill="none" stroke="#fff" stroke-width="6"/><path d="M76 70h12v18H76z" fill="#f4d58d"/><path d="M450 88l16-42 16 42z" fill="#1f6b40"/><g transform="translate(250 36)"><path d="M16 18L82 2 74 12 90 13 68 21Z" fill="#2c8a55"/><path d="M4 50V36l18-4 12-12h34l16 13 20 5v12z" fill="#c8102e"/><path d="M37 24h13v10H27zM55 24h12l11 10H55z" fill="#cfe8ff"/><g fill="#222" stroke="#bbb" stroke-width="3"><circle cx="26" cy="51" r="9"/><circle cx="82" cy="51" r="9"/></g></g><g fill="#fff"><circle cx="205" cy="30" r="2"/><circle cx="400" cy="18" r="2"/><circle cx="22" cy="28" r="2"/></g>');
    var css = [
        ".nv{pointer-events:none;line-height:0}",
        ".nv svg{display:block;width:100%;height:auto}",
        ".nv-nieve{position:fixed;inset:0;overflow:hidden;z-index:8999}",
        ".nv-nieve i{position:absolute;top:-10px;border-radius:50%;background:#fff;box-shadow:0 0 3px #8fb4d9;animation:nv-cae linear infinite}",
        "@keyframes nv-cae{to{transform:translate(30px,105vh)}}",
        ".nv-uno{position:absolute;bottom:10px;z-index:3;width:90px}",
        ".nv-uno.izq{left:14px}.nv-uno.der{right:14px}.nv-uno.chico{width:52px}",
        ".nv-rama{position:absolute;z-index:3;right:0;width:260px;transform:scaleX(-1)}",
        ".nv-bola{transform-box:fill-box;transform-origin:top center;animation:nv-mece 4s ease-in-out infinite alternate}",
        "@keyframes nv-mece{from{transform:rotate(-4deg)}to{transform:rotate(4deg)}}",
        ".nv-escena{background:#0c0c0e;padding-top:16px}",
        ".nv-escena svg{max-width:720px;margin:0 auto}",
        "@media(max-width:600px){.nv-uno{width:62px}.nv-rama{width:140px}}",
        "@media(prefers-reduced-motion:reduce){.nv-nieve{display:none}.nv-bola{animation:none}}"
    ].join("");

    function crear(clase, html, padre, antes) {
        var d = document.createElement("div");
        d.className = "nv " + clase;
        d.setAttribute("aria-hidden", "true");
        d.innerHTML = html;
        padre.insertBefore(d, antes || null);
        return d;
    }

    // Un adorno nunca tapa contenido: si choca, se achica y, si sigue chocando, se oculta.
    function choca(deco, seccion) {
        var a = deco.getBoundingClientRect();
        return Array.prototype.some.call(seccion.querySelectorAll("h1,h2,h3,h4,h5,h6,p,li,a,button,input,select,label,img,iframe,span"), function (el) {
            if (deco.contains(el) || el.closest(".nv")) return false;
            var b = el.getBoundingClientRect();
            return b.width && b.height && a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
        });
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

        function anclar(el) { if (getComputedStyle(el).position === "static") el.style.position = "relative"; }
        var portada = document.querySelector(".slider_area,.catalogo_hero"), colgante;
        if (portada) { anclar(portada); colgante = crear("nv-rama", rama(), portada); }
        var rincones = [], n = 0;
        Object.keys(adornos).forEach(function (clase) {
            var sec = document.querySelector("." + clase);
            if (!sec) return;
            anclar(sec);
            rincones.push([crear("nv-uno " + (n++ % 2 ? "izq" : "der"), adornos[clase], sec), sec]);
        });
        var pie = document.querySelector("footer");
        if (pie) crear("nv-escena", escena, pie.parentNode, pie);

        function acomodar() {
            // La rama arranca debajo del encabezado para no tapar el menú.
            var menu = document.querySelector(".main-header-area");
            if (colgante) colgante.style.top = Math.max(0, menu ? menu.getBoundingClientRect().bottom - portada.getBoundingClientRect().top : 0) + "px";
            rincones.forEach(function (r) {
                var d = r[0];
                d.style.display = "";
                d.classList.remove("chico");
                if (choca(d, r[1])) d.classList.add("chico");
                if (choca(d, r[1])) d.style.display = "none";
            });
        }
        // Se revisa de nuevo cuando cargan fotos y vehículos o cambia el tamaño.
        var espera;
        function luego() { clearTimeout(espera); espera = setTimeout(acomodar, 300); }
        acomodar();
        window.addEventListener("load", luego);
        window.addEventListener("resize", luego);
        if (window.ResizeObserver) new ResizeObserver(luego).observe(document.body);
    }

    fetch("/data/navidad.json?v=" + Date.now(), { cache: "no-store" })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) { if (d && d.activo === true) decorar(); })
        .catch(function () {});
})();
