// I browser basati su Chromium considerano non valido "ed2k://|file|..." perché "|"
// non è ammesso subito dopo "://", quindi il clic non fa nulla. Codificando i caratteri
// vietati il link torna valido; eMule li decodifica da solo quando lo riceve.
(() => {
  const PREFIX = /^\s*ed2k:\/\/(?=\||%7c)/i;

  function fixLink(raw) {
    if (!PREFIX.test(raw)) return null;
    const body = raw.replace(PREFIX, '').trim();
    // Lascia intatte le sequenze %XX già presenti, codifica tutto il resto tranne "/".
    return 'ed2k://' + body.replace(/%[0-9a-f]{2}|[^%/]+|%|\//gi, part => {
      if (part === '/' || /^%[0-9a-f]{2}$/i.test(part)) return part;
      return encodeURIComponent(part.toWellFormed ? part.toWellFormed() : part);
    });
  }

  function onPointer(event) {
    const link = event.composedPath().find(n => n instanceof Element && n.matches('a[href], area[href]'));
    if (!link) return;
    const raw = link.getAttribute('href');
    const fixed = fixLink(raw);
    if (fixed && fixed !== raw) link.setAttribute('href', fixed);
  }

  // In fase di cattura: il link viene corretto prima che il browser lo segua.
  for (const type of ['click', 'auxclick']) window.addEventListener(type, onPointer, true);
})();
