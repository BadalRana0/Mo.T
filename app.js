// Mo.T application loader. Load classic scripts in order so shared state remains in the global scope.
(function(){
  const files = [
    'app-01.js',
    'app-02.js',
    'app-03.js',
    'app-04.js',
    'app-05.js',
    'app-06.js',
    'app-07.js',
    'app-08.js',
    'app-09.js',
    'app-10.js',
    'app-11.js',
    'app-12.js'
  ];
  let index = 0;
  function loadNext(){
    if(index >= files.length) return;
    const script = document.createElement('script');
    script.src = files[index++];
    script.onload = loadNext;
    script.onerror = () => console.error('Mo.T failed to load ' + script.src);
    document.body.appendChild(script);
  }
  loadNext();
})();