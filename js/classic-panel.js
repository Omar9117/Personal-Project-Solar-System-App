(function () {
  var info = {
    sun: ['The Sun', 'The star at the centre of our Solar System.'],
    mercury: ['Mercury', 'The smallest planet, orbiting closest to the Sun.'],
    venus: ['Venus', 'A rocky world with a dense atmosphere and extreme heat.'],
    earth: ['Earth', 'Our home, with liquid water on its surface and known life.'],
    mars: ['Mars', 'The red planet, home to enormous volcanoes and ancient valleys.'],
    jupiter: ['Jupiter', 'The largest planet, known for its giant storms and cloud bands.'],
    saturn: ['Saturn', 'A gas giant surrounded by a spectacular system of icy rings.'],
    uranus: ['Uranus', 'A pale blue ice giant that rotates at an unusual angle.'],
    neptune: ['Neptune', 'A distant blue ice giant with extremely powerful winds.']
  };
  var panel = document.getElementById('classic-panel');
  var stage = document.querySelector('.classic-stage');
  if (!panel || !stage) return;
  var nameEl = document.getElementById('classic-panel-name');
  var descEl = document.getElementById('classic-panel-description');
  var linkEl = document.getElementById('classic-panel-link');
  var selected = null;

  function close() {
    panel.hidden = true;
    if (selected) selected.classList.remove('is-selected');
    selected = null;
  }

  stage.querySelectorAll('.classic-planet, .classic-sun a').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var m = (a.getAttribute('href') || '').match(/planets\/(\w+)\.html/);
      if (!m || !info[m[1]]) return;
      e.preventDefault();
      if (selected) selected.classList.remove('is-selected');
      selected = a;
      a.classList.add('is-selected');
      nameEl.textContent = info[m[1]][0];
      descEl.textContent = info[m[1]][1];
      linkEl.href = 'planets/' + m[1] + '.html';
      panel.hidden = false;
    });
  });

  document.getElementById('classic-panel-close').addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  stage.addEventListener('click', function (e) {
    if (!e.target.closest('.classic-planet, .classic-sun a, .classic-panel')) close();
  });
})();
