/**
 * DYG-BTP — Pages Équipes
 * Gestion du "Voir plus / Voir moins" sur les descriptions
 */
(function () {
    'use strict';

    document.addEventListener('DOMContentLoaded', function () {
        initVoirPlus();
    });

    // Réinitialiser après injection dynamique (cms-content.js)
    window.addEventListener('dyg:equipe-updated', function () {
        initVoirPlus();
    });

    function initVoirPlus() {
        document.querySelectorAll('.eq-membre-desc').forEach(function (desc) {
            // Ne pas dupliquer les boutons
            if (desc.nextElementSibling && desc.nextElementSibling.classList.contains('eq-membre-voir-plus')) return;

            // Vérifier si le texte est tronqué
            const lineHeight  = parseInt(getComputedStyle(desc).lineHeight) || 24;
            const maxHeight   = lineHeight * 3; // 3 lignes
            const isLong      = desc.scrollHeight > maxHeight + 4;

            if (!isLong) return;

            const btn = document.createElement('button');
            btn.className = 'eq-membre-voir-plus';
            btn.textContent = 'Voir plus ↓';
            btn.setAttribute('aria-expanded', 'false');

            btn.addEventListener('click', function () {
                const isExpanded = desc.classList.toggle('expanded');
                btn.textContent  = isExpanded ? 'Voir moins ↑' : 'Voir plus ↓';
                btn.setAttribute('aria-expanded', String(isExpanded));
            });

            desc.insertAdjacentElement('afterend', btn);
        });
    }
})();
