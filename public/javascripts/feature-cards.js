/**
 * Feature cards hover effect
 * Makes dt+dd pairs in the same grid cell hover together as one card
 */
(function() {
    'use strict';

    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initFeatureCardHover);
    } else {
        initFeatureCardHover();
    }

    function initFeatureCardHover() {
        const featureGrid = document.querySelector('.features-grid .dlist dl');
        if (!featureGrid) return;

        const dts = featureGrid.querySelectorAll('dt.hdlist1');
        const dds = featureGrid.querySelectorAll('dd');

        // Pair up dt and dd elements (they come in order in the DOM)
        for (let i = 0; i < Math.min(dts.length, dds.length); i++) {
            const dt = dts[i];
            const dd = dds[i];

            // Add hover class to both when hovering over dt
            dt.addEventListener('mouseenter', function() {
                dt.classList.add('card-hover');
                dd.classList.add('card-hover');
            });

            dt.addEventListener('mouseleave', function() {
                dt.classList.remove('card-hover');
                dd.classList.remove('card-hover');
            });

            // Add hover class to both when hovering over dd
            dd.addEventListener('mouseenter', function() {
                dt.classList.add('card-hover');
                dd.classList.add('card-hover');
            });

            dd.addEventListener('mouseleave', function() {
                dt.classList.remove('card-hover');
                dd.classList.remove('card-hover');
            });
        }
    }
})();
