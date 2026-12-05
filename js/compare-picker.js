/* ============================================================
   Planet head-to-head picker  ·  compare.html
   Builds the two-planet selector above the big data table:
   a to-scale size comparison plus a side-by-side fact sheet.
   No dependencies.
   ============================================================ */

(function () {
    'use strict';

    var root = document.querySelector('[data-duel]');
    if (!root) return;

    /* ---------------- planet data ----------------
       Figures follow the numbers already used on the site
       (table on this page + the planet pages). */

    var PLANETS = [
        {
            id: 'mercury', name: 'Mercury', type: 'Rocky',
            diameter: 4879, diameterLabel: '4,879 km',
            mass: 0.055, massLabel: '0.06× Earth',
            gravity: 3.7, distanceLabel: '57.9 million km', distanceShort: '57.9M km', au: 0.39,
            dayHours: 1416, dayLabel: '59 Earth days',
            yearDays: 88, yearLabel: '88 days',
            moonsCount: 0, moonsLabel: 'None',
            tempC: 167, tempLabel: '167 °C (average)', tempShort: '167 °C',
            composition: 'Silicate rock with an iron core',
            soft: 'rgba(201, 192, 182, .22)',
            color: '#c9c0b6',
            glow: 'rgba(201, 192, 182, .32)',
            skin: 'radial-gradient(circle at 32% 28%, #cfc6bd, #8d837c 45%, #4a443f 78%, #241f1c)'
        },
        {
            id: 'venus', name: 'Venus', type: 'Rocky',
            diameter: 12104, diameterLabel: '12,104 km',
            mass: 0.815, massLabel: '0.82× Earth',
            gravity: 8.9, distanceLabel: '108.2 million km', distanceShort: '108.2M km', au: 0.72,
            dayHours: 5832, dayLabel: '243 Earth days',
            yearDays: 225, yearLabel: '225 days',
            moonsCount: 0, moonsLabel: 'None',
            tempC: 464, tempLabel: '464 °C (average)', tempShort: '464 °C',
            composition: 'Silicate rock under a thick CO₂ atmosphere',
            soft: 'rgba(240, 207, 138, .22)',
            color: '#f0cf8a',
            glow: 'rgba(240, 207, 138, .35)',
            skin: 'radial-gradient(circle at 32% 28%, #ffe9b8, #e3bd77 48%, #9c7434 80%, #4a3212)'
        },
        {
            id: 'earth', name: 'Earth', type: 'Rocky',
            diameter: 12742, diameterLabel: '12,742 km',
            mass: 1, massLabel: '1 Earth',
            gravity: 9.8, distanceLabel: '149.6 million km', distanceShort: '149.6M km', au: 1.0,
            dayHours: 24, dayLabel: '24 hours',
            yearDays: 365.25, yearLabel: '365.25 days',
            moonsCount: 1, moonsLabel: '1 (the Moon)',
            tempC: 15, tempLabel: '15 °C (average)', tempShort: '15 °C',
            composition: 'Silicate rock and metal, with oceans',
            soft: 'rgba(90, 168, 255, .24)',
            color: '#5aa8ff',
            glow: 'rgba(90, 168, 255, .42)',
            skin: 'radial-gradient(circle at 32% 28%, #a8d8ff, #4a9bdc 40%, #1f5fa0 72%, #0a2c52)'
        },
        {
            id: 'mars', name: 'Mars', type: 'Rocky',
            diameter: 6779, diameterLabel: '6,779 km',
            mass: 0.107, massLabel: '0.11× Earth',
            gravity: 3.7, distanceLabel: '227.9 million km', distanceShort: '227.9M km', au: 1.52,
            dayHours: 24.6, dayLabel: '24.6 hours',
            yearDays: 687, yearLabel: '687 days',
            moonsCount: 2, moonsLabel: '2 (Phobos, Deimos)',
            tempC: -63, tempLabel: '−63 °C (average)', tempShort: '−63 °C',
            composition: 'Iron-oxide dust over rock and metal',
            soft: 'rgba(224, 118, 74, .22)',
            color: '#e0764a',
            glow: 'rgba(224, 118, 74, .36)',
            skin: 'radial-gradient(circle at 32% 28%, #ffb98a, #d1653a 45%, #8c3418 78%, #3d1207)'
        },
        {
            id: 'jupiter', name: 'Jupiter', type: 'Gas giant',
            diameter: 139820, diameterLabel: '139,820 km',
            mass: 317.8, massLabel: '317.8× Earth',
            gravity: 24.8, distanceLabel: '778.6 million km', distanceShort: '778.6M km', au: 5.2,
            dayHours: 9.9, dayLabel: '9.9 hours',
            yearDays: 4331, yearLabel: '11.86 years',
            moonsCount: 95, moonsLabel: '95+ known',
            tempC: -108, tempLabel: '−108 °C (cloud tops)', tempShort: '−108 °C',
            composition: 'Hydrogen and helium',
            soft: 'rgba(224, 178, 121, .22)',
            color: '#e0b279',
            glow: 'rgba(224, 178, 121, .36)',
            skin: 'repeating-linear-gradient(178deg, rgba(255,255,255,.055) 0 5%, rgba(90,50,20,.10) 5% 10%), radial-gradient(circle at 32% 28%, #f6e3c0, #d9a86b 48%, #9a6a37 80%, #4a2c12)'
        },
        {
            id: 'saturn', name: 'Saturn', type: 'Gas giant',
            diameter: 116460, diameterLabel: '116,460 km',
            mass: 95.2, massLabel: '95.2× Earth',
            gravity: 10.4, distanceLabel: '1.43 billion km', distanceShort: '1.43B km', au: 9.58,
            dayHours: 10.7, dayLabel: '10.7 hours',
            yearDays: 10759, yearLabel: '29.45 years',
            moonsCount: 270, moonsLabel: '270+ known',
            tempC: -139, tempLabel: '−139 °C (cloud tops)', tempShort: '−139 °C',
            composition: 'Hydrogen and helium, plus its rings',
            soft: 'rgba(232, 211, 160, .22)',
            color: '#e8d3a0',
            glow: 'rgba(232, 211, 160, .36)',
            skin: 'repeating-linear-gradient(176deg, rgba(255,255,255,.06) 0 6%, rgba(120,90,40,.09) 6% 12%), radial-gradient(circle at 32% 28%, #fdf1cf, #e5cd97 50%, #b08f52 82%, #5c4420)'
        },
        {
            id: 'uranus', name: 'Uranus', type: 'Ice giant',
            diameter: 50724, diameterLabel: '50,724 km',
            mass: 14.5, massLabel: '14.5× Earth',
            gravity: 8.9, distanceLabel: '2.87 billion km', distanceShort: '2.87B km', au: 19.2,
            dayHours: 17.2, dayLabel: '17.2 hours',
            yearDays: 30687, yearLabel: '84 years',
            moonsCount: 28, moonsLabel: '28 known',
            tempC: -197, tempLabel: '−197 °C (average)', tempShort: '−197 °C',
            composition: 'Water, ammonia and methane',
            soft: 'rgba(143, 230, 242, .24)',
            color: '#8fe6f2',
            glow: 'rgba(143, 230, 242, .42)',
            skin: 'radial-gradient(circle at 32% 28%, #d6fbff, #93e6f0 45%, #4aa8bd 78%, #164e5c)'
        },
        {
            id: 'neptune', name: 'Neptune', type: 'Ice giant',
            diameter: 49244, diameterLabel: '49,244 km',
            mass: 17.1, massLabel: '17.1× Earth',
            gravity: 11.2, distanceLabel: '4.5 billion km', distanceShort: '4.5B km', au: 30.1,
            dayHours: 16.1, dayLabel: '16.1 hours',
            yearDays: 60190, yearLabel: '164.8 years',
            moonsCount: 16, moonsLabel: '16 known',
            tempC: -201, tempLabel: '−201 °C (average)', tempShort: '−201 °C',
            composition: 'Water, ammonia and methane',
            soft: 'rgba(111, 155, 255, .24)',
            color: '#6f9bff',
            glow: 'rgba(111, 155, 255, .42)',
            skin: 'radial-gradient(circle at 32% 28%, #a9c6ff, #4a7be0 45%, #23479e 78%, #0b1d4a)'
        }
    ];

    var byId = {};
    PLANETS.forEach(function (p) { byId[p.id] = p; });

    var PRESETS = [
        ['earth', 'mars'],
        ['venus', 'earth'],
        ['jupiter', 'saturn'],
        ['earth', 'jupiter'],
        ['uranus', 'neptune'],
        ['mercury', 'earth']
    ];

    /* ---------------- small helpers ---------------- */

    function roundSig(n) {
        if (n >= 1000) return Math.round(n / 100) * 100;
        if (n >= 100) return Math.round(n / 10) * 10;
        if (n >= 10) return Math.round(n);
        return Math.round(n * 10) / 10;
    }

    function withCommas(n) {
        return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    }

    function ratioText(a, b) {
        var hi = Math.max(a, b), lo = Math.min(a, b);
        if (!lo) return '—';
        var r = hi / lo;
        if (r < 1.05) return 'even';
        return '×' + withCommas(r < 10 ? r.toFixed(1) : Math.round(r));
    }

    /* ---------------- build the selects ---------------- */

    var selectA = root.querySelector('[data-planet-a]');
    var selectB = root.querySelector('[data-planet-b]');

    PLANETS.forEach(function (p) {
        [selectA, selectB].forEach(function (sel) {
            var opt = document.createElement('option');
            opt.value = p.id;
            opt.textContent = p.name;
            sel.appendChild(opt);
        });
    });

    var presetWrap = root.querySelector('[data-presets]');
    PRESETS.forEach(function (pair) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'preset';
        btn.textContent = byId[pair[0]].name + ' vs ' + byId[pair[1]].name;
        btn.setAttribute('data-a', pair[0]);
        btn.setAttribute('data-b', pair[1]);
        presetWrap.appendChild(btn);
    });

    var stage = root.querySelector('[data-stage]');
    var caption = root.querySelector('[data-caption]');
    var rowsWrap = root.querySelector('[data-rows]');
    var swapBtn = root.querySelector('[data-swap]');

    /* ---------------- metric definitions ---------------- */

    var METRICS = [
        {
            label: 'Diameter', value: function (p) { return p.diameter; },
            text: function (p) { return p.diameterLabel; }
        },
        {
            label: 'Mass', value: function (p) { return p.mass; },
            text: function (p) { return p.massLabel; }
        },
        {
            label: 'Surface gravity', value: function (p) { return p.gravity; },
            text: function (p) { return p.gravity.toFixed(1) + ' m/s²'; },
            note: function (a, b) {
                if (a.id === 'earth' || b.id === 'earth') {
                    var other = a.id === 'earth' ? b : a;
                    var f = (other.gravity / 9.8);
                    return 'You would weigh ' + f.toFixed(1) + '× as much on ' + other.name + ' as on Earth.';
                }
                return null;
            }
        },
        {
            label: 'Distance from Sun', value: function (p) { return p.au; },
            text: function (p, narrow) { return narrow ? p.distanceShort : p.distanceLabel; }
        },
        {
            label: 'Day length', value: function (p) { return p.dayHours; },
            text: function (p) { return p.dayLabel; },
            note: function (a, b) {
                var r = a.dayHours / b.dayHours;
                if (r > 1.05) return 'One day on ' + a.name + ' lasts ' + (r < 10 ? r.toFixed(1) : Math.round(r)) + '× as long as one on ' + b.name + '.';
                if (r < 0.95) return 'One day on ' + b.name + ' lasts ' + ((1 / r) < 10 ? (1 / r).toFixed(1) : Math.round(1 / r)) + '× as long as one on ' + a.name + '.';
                return null;
            }
        },
        {
            label: 'Year length', value: function (p) { return p.yearDays; },
            text: function (p) { return p.yearLabel; },
            note: function (a, b) {
                var hi = a.yearDays > b.yearDays ? a : b;
                var lo = hi === a ? b : a;
                var r = hi.yearDays / lo.yearDays;
                if (r < 1.05) return null;
                return 'One year on ' + hi.name + ' takes ' + (r < 10 ? r.toFixed(1) : Math.round(r)) + ' of ' + lo.name + '\'s years.';
            }
        },
        {
            label: 'Known moons',
            text: function (p) { return p.moonsLabel; },
            chip: function (a, b) {
                if (a.moonsCount === b.moonsCount) return 'same';
                return (a.moonsCount > b.moonsCount ? a.name : b.name) + ' more';
            }
        },
        {
            label: 'Temperature',
            text: function (p, narrow) { return narrow ? p.tempShort : p.tempLabel; },
            chip: function (a, b) {
                if (a.tempC === b.tempC) return 'same';
                return 'Δ ' + Math.abs(a.tempC - b.tempC) + ' °C';
            },
            note: function (a, b) {
                var hot = a.tempC > b.tempC ? a : b;
                var cold = hot === a ? b : a;
                return hot.name + ' is ' + Math.abs(hot.tempC - cold.tempC) + ' °C warmer than ' + cold.name + ' on average.';
            }
        },
        {
            label: 'Type',
            text: function (p) { return p.type; },
            chip: function (a, b) { return a.type === b.type ? 'same' : 'different'; }
        },
        {
            label: 'Main composition',
            text: function (p) { return p.composition; }
        }
    ];

    /* ---------------- render ---------------- */

    function stageSizes(a, b) {
        var w = stage.clientWidth || 640;
        var narrow = window.innerWidth < 620;
        var max = Math.round(Math.min(narrow ? 132 : 208, w * (narrow ? 0.33 : 0.3)));
        var big = Math.max(a.diameter, b.diameter);
        var sizeA = Math.max(7, Math.round(max * a.diameter / big));
        var sizeB = Math.max(7, Math.round(max * b.diameter / big));
        return { a: sizeA, b: sizeB, slot: max };
    }

    function render() {
        var a = byId[selectA.value];
        var b = byId[selectB.value];
        if (!a || !b) return;

        var sizes = stageSizes(a, b);
        var same = a.id === b.id;

        /* --- stage --- */
        stage.style.setProperty('--slot', sizes.slot + 'px');
        stage.innerHTML = [
            sideHTML(a, sizes.a, 'a'),
            '<span class="stage-vs" aria-hidden="true">vs</span>',
            sideHTML(b, sizes.b, 'b')
        ].join('');

        /* --- caption --- */
        var wide = a.diameter > b.diameter ? a : b;
        var thin = wide === a ? b : a;
        var r = wide.diameter / thin.diameter;
        var vol = Math.pow(r, 3);
        var html;

        if (same) {
            html = 'Same planet twice — pick a different world in one of the menus for a real comparison.';
        } else if (r < 1.06) {
            html = '<strong>' + a.name + '</strong> and <strong>' + b.name + '</strong> are almost the same size — ' +
                thin.name + ' is ' + (thin.diameter / wide.diameter * 100).toFixed(0) + '% of ' + wide.name + '\'s diameter.';
        } else {
            html = '<strong>' + wide.name + '</strong> is <strong>' + (r < 10 ? r.toFixed(1) : Math.round(r)) + '×</strong> wider than ' +
                thin.name + '. About <strong>' + withCommas(roundSig(vol)) + '</strong> ' + thin.name +
                '-sized worlds would fit inside it.';
        }
        if (!same) {
            html += ' <span class="stage-note">Discs are drawn to scale, ' + a.name + ' on the left, ' + b.name + ' on the right.</span>';
        }
        caption.innerHTML = html;

        /* --- stat rows --- */
        var narrow = window.innerWidth < 620;
        rowsWrap.innerHTML = METRICS.map(function (m) {
            return rowHTML(m, a, b, narrow);
        }).join('');

        /* --- presets pressed state --- */
        Array.prototype.forEach.call(presetWrap.children, function (btn) {
            var on = (btn.getAttribute('data-a') === a.id && btn.getAttribute('data-b') === b.id) ||
                     (btn.getAttribute('data-a') === b.id && btn.getAttribute('data-b') === a.id);
            btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        });

        /* --- highlight the two rows in the big table --- */
        Array.prototype.forEach.call(document.querySelectorAll('tbody tr[data-planet]'), function (tr) {
            var id = tr.getAttribute('data-planet');
            var pick = id === a.id ? a : (id === b.id ? b : null);
            tr.classList.toggle('duel-pick', !!pick && !same);
            if (pick) tr.style.setProperty('--pick', pick.color);
            else tr.style.removeProperty('--pick');
        });
    }

    function sideHTML(p, size, which) {
        return '<div class="stage-side">' +
            '<div class="disc-slot"><div class="disc" style="--size:' + size + 'px; --skin:' + p.skin + '; --glow:' + p.glow + '"></div></div>' +
            '<p class="disc-name">' + p.name + '</p>' +
            '<p class="disc-meta">' + p.diameterLabel + ' · ' + p.type + '</p>' +
            '</div>';
    }

    function rowHTML(m, a, b, narrow) {
        var hasBars = typeof m.value === 'function';
        var va = hasBars ? m.value(a) : 0;
        var vb = hasBars ? m.value(b) : 0;
        var max = Math.max(va, vb);
        var pctA = hasBars && max ? Math.max(2, va / max * 100) : 0;
        var pctB = hasBars && max ? Math.max(2, vb / max * 100) : 0;
        var winA = hasBars && va > vb;
        var winB = hasBars && vb > va;
        var chip;

        if (hasBars) chip = ratioText(va, vb);
        else if (typeof m.chip === 'function') chip = m.chip(a, b);

        var html = '<div class="row">' +
            '<div class="row-top">' +
                '<span class="val a' + (winA ? ' win' : '') + '" style="--accent:' + a.color + '">' + m.text(a, narrow) + '</span>' +
                '<span class="row-label">' + m.label + '</span>' +
                '<span class="val b' + (winB ? ' win' : '') + '" style="--accent:' + b.color + '">' + m.text(b, narrow) + '</span>' +
            '</div>';

        if (hasBars || chip) {
            html += '<div class="row-bars" style="--skin-a:' + a.color + '; --skin-b:' + b.color +
                '; --soft-a:' + a.soft + '; --soft-b:' + b.soft + '">' +
                (hasBars
                    ? '<div class="track a"><span class="bar" style="width:' + pctA.toFixed(1) + '%"></span></div>'
                    : '<div class="track a" style="background:transparent"></div>') +
                '<span class="row-ratio">' + (chip || '—') + '</span>' +
                (hasBars
                    ? '<div class="track b"><span class="bar" style="width:' + pctB.toFixed(1) + '%"></span></div>'
                    : '<div class="track b" style="background:transparent"></div>') +
                '</div>';
        }

        if (typeof m.note === 'function') {
            var note = m.note(a, b);
            if (note) html += '<p class="row-note">' + note + '</p>';
        }

        return html + '</div>';
    }

    /* ---------------- events ---------------- */

    function setPair(aId, bId) {
        selectA.value = aId;
        selectB.value = bId;
        render();
    }

    selectA.addEventListener('change', render);
    selectB.addEventListener('change', render);

    swapBtn.addEventListener('click', function () {
        var a = selectA.value;
        selectA.value = selectB.value;
        selectB.value = a;
        render();
    });

    presetWrap.addEventListener('click', function (e) {
        var btn = e.target.closest('button[data-a]');
        if (!btn) return;
        setPair(btn.getAttribute('data-a'), btn.getAttribute('data-b'));
    });

    var resizeTimer;
    window.addEventListener('resize', function () {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(render, 150);
    });

    /* ---------------- start ---------------- */

    var params = new URLSearchParams(window.location.search);
    var startA = byId[params.get('a')] ? params.get('a') : 'earth';
    var startB = byId[params.get('b')] ? params.get('b') : 'mars';
    selectA.value = startA;
    selectB.value = startB;
    root.classList.add('is-ready');
    render();
})();
