// Carrousel, menu mobile et bouton "retour en haut" – Lycée Robert Schuman
(function () {
    var track = document.getElementById('track');
    var dots = document.getElementById('dots');
    var n = track.children.length;   // nombre de diapositives (calculé automatiquement)
    var delay = 6000;                // temps entre deux diapositives, en millisecondes
    var i = 0, timer = null;

    // Création des points de navigation
    for (var k = 0; k < n; k++) {
        (function (k) {
            var b = document.createElement('button');
            b.setAttribute('aria-label', 'Aller à la diapositive ' + (k + 1));
            b.onclick = function () { go(k, true); };
            dots.appendChild(b);
        })(k);
    }

    // Aller à une diapositive
    function go(x, byUser) {
        i = (x + n) % n;
        track.style.transform = 'translateX(-' + (i * 100) + '%)';
        [].forEach.call(dots.children, function (d, j) {
            d.setAttribute('aria-current', j === i);
        });
        if (byUser) { clearInterval(timer); timer = null; }   // arrête le défilement auto après un clic
    }

    document.getElementById('prev').onclick = function () { go(i - 1, true); };
    document.getElementById('next').onclick = function () { go(i + 1, true); };

    go(0);

    // Défilement automatique (désactivé si l'utilisateur préfère moins d'animations)
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        timer = setInterval(function () { go(i + 1); }, delay);
    }

    // Menu mobile
    var burger = document.getElementById('burger');
    var menu = document.getElementById('menu');
    burger.onclick = function () {
        var open = menu.classList.toggle('open');
        burger.setAttribute('aria-expanded', open);
    };

    // Bouton retour en haut
    var toTop = document.querySelector('.to-top');
    window.addEventListener('scroll', function () {
        toTop.classList.toggle('show', window.scrollY > 300);
    });
})();