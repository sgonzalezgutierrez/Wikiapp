async function obtenerArticulosPorPais(pais, limite = 20) {
  const dominio = 'es.' + 'wikipedia.org';
  const baseUrl = `https://${dominio}/w/api.php`;
  
  const params = new URLSearchParams({
    action: 'query',
    list: 'categorymembers',
    cmtitle: `Categoría:${pais}`,
    cmtype: 'page',
    cmlimit: limite,
    format: 'json',
    origin: '*'
  });

  try {
    const respuesta = await fetch(`${baseUrl}?${params.toString()}`, {
      headers: {
        'User-Agent': 'MiProyectoJS/1.0 (contacto@ejemplo.com)'
      }
    });
    const datos = await respuesta.json();
    const articulos = datos.query.categorymembers;

    return articulos.map(art => ({
      id: art.pageid,
      titulo: art.title,
      url: `https://${dominio}/?curid=${art.pageid}`
    }));
  } catch (error) {
    console.error('Error al consultar Wikipedia:', error);
  }
}

obtenerArticulosPorPais('Uruguay', 10).then(console.log);
