(async () => {
  const base = 'https://raw.githubusercontent.com/Loe159/Loe159.github.io/main/files/';
  const files = [
    'ent5003-qcm-difficile.part1.b64',
    'ent5003-qcm-difficile.part2.b64',
    'ent5003-qcm-difficile.part3.b64',
    'ent5003-qcm-difficile.part4.b64'
  ];

  const parts = await Promise.all(files.map(async (file) => {
    const response = await fetch(base + file, { cache: 'no-store' });
    if (!response.ok) {
      throw new Error(`Téléchargement impossible : ${file} (${response.status})`);
    }
    return (await response.text()).trim();
  }));

  const compressed = Uint8Array.from(atob(parts.join('')), c => c.charCodeAt(0));
  const stream = new Blob([compressed])
    .stream()
    .pipeThrough(new DecompressionStream('gzip'));
  const script = await new Response(stream).text();

  (0, eval)(script);
})().catch((error) => {
  console.error('Impossible de charger le QCM ENT5003 durci :', error);
});
