/* Decoración navideña. Solo se muestra si data/navidad.json dice activo: true. */
(function () {
    "use strict";
    var arbol = '<svg viewBox="0 0 60 80"><rect x="26" y="66" width="8" height="12" fill="#7a4a24"/><path d="M30 8 44 30H37L50 49H42L56 68H4L18 49H10L23 30H16Z" fill="#1f7a45"/><path d="M30 0l3 6 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1z" fill="#ffd23f"/><g fill="#ff4d4d"><circle cx="27" cy="26" r="3"/><circle cx="36" cy="43" r="3"/><circle cx="18" cy="60" r="3"/></g><g fill="#ffd23f"><circle cx="23" cy="44" r="3"/><circle cx="42" cy="61" r="3"/></g></svg>';
    function regalo(c, l) {
        return '<svg viewBox="0 0 60 60"><path d="M8 24h44v34H8zM5 16h50v11H5z" fill="' + c + '"/><path d="M26 16h8v42h-8z" fill="' + l + '"/><path d="M30 16C12 16 14 0 24 5l6 11 6-11c10-5 12 11-6 11z" fill="none" stroke="' + l + '" stroke-width="4"/></svg>';
    }
    var rojo = regalo("#e31b23", "#ffd23f"), verde = regalo("#1f7a45", "#fff");
    var css = [
        ".nv{pointer-events:none;line-height:0}",
        ".nv svg{display:block;width:100%;height:auto}",
        ".nv-luces{position:fixed;top:0;left:0;right:0;z-index:9000;display:flex;justify-content:space-around;border-top:2px solid #1f5c38}",
        ".nv-luces i{width:9px;height:14px;border-radius:50%;background:var(--c);box-shadow:0 0 9px 2px var(--c);animation:nv-luz 1.4s infinite alternate}",
        ".nv-luces i:nth-child(even){animation-delay:.7s}",
        "@keyframes nv-luz{to{opacity:.35;box-shadow:none}}",
        ".nv-nieve{position:fixed;inset:0;overflow:hidden;z-index:8999}",
        ".nv-nieve i{position:absolute;top:-10px;border-radius:50%;background:#fff;box-shadow:0 0 3px #8fb4d9;animation:nv-cae linear infinite}",
        "@keyframes nv-cae{to{transform:translate(30px,105vh)}}",
        ".nv-rincon{position:absolute;bottom:6px;z-index:3;display:flex;align-items:flex-end;gap:2px;width:120px}",
        ".nv-rincon.izq{left:8px}.nv-rincon.der{right:8px}",
        ".nv-rincon span:first-child{width:62%}.nv-rincon span:last-child{width:36%}",
        ".nv-rincon.chico{width:64px}",
        ".nv-escena{display:flex;justify-content:space-around;align-items:flex-end;background:#0c0c0e;padding:24px 8px 0;border-bottom:8px solid #fff}",
        ".nv-escena span{width:clamp(30px,6vw,70px)}",
        "@media(max-width:600px){.nv-escena span:nth-child(n+8){display:none}.nv-rincon{width:80px}}",
        "@media(prefers-reduced-motion:reduce){.nv-nieve{display:none}.nv-luces i{animation:none}}"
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

        var colores = ["#ff4d4d", "#ffd23f", "#4dc3ff", "#5ee07a"], luces = "", i;
        for (i = 0; i < Math.ceil(window.innerWidth / 45); i++) luces += '<i style="--c:' + colores[i % 4] + '"></i>';
        crear("nv-luces", luces, document.body);

        var nieve = "";
        for (i = 0; i < 28; i++) {
            var t = 3 + Math.random() * 4;
            nieve += '<i style="left:' + Math.random() * 100 + '%;width:' + t + 'px;height:' + t + 'px;animation-duration:' + (9 + Math.random() * 10) + 's;animation-delay:-' + Math.random() * 18 + 's"></i>';
        }
        crear("nv-nieve", nieve, document.body);

        var rincones = [];
        document.querySelectorAll(".slider_area,.vehicle_area,.adapt_area,.nosotros_home_area,.catalogo_hero,.catalogo_area,.clientes_area").forEach(function (s, n) {
            if (getComputedStyle(s).position === "static") s.style.position = "relative";
            ["izq", "der"].forEach(function (lado, k) {
                var par = (n + k) % 2;
                var html = "<span>" + (par ? rojo : arbol) + "</span><span>" + (par ? verde : rojo) + "</span>";
                rincones.push([crear("nv-rincon " + lado, html, s), s]);
            });
        });

        var pie = document.querySelector("footer");
        if (pie) {
            var fila = [arbol, rojo, arbol, verde, arbol, rojo, arbol, verde, arbol, rojo, arbol];
            crear("nv-escena", "<span>" + fila.join("</span><span>") + "</span>", pie.parentNode, pie);
        }

        function acomodar() {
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
