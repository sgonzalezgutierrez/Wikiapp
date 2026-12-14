document
    .getElementById("comboboxPais")
    .addEventListener('change', function (event) {
        let pais = event.target.value;
        obtenerArticulosPorPais(pais, 10).then(data => {
            let infoCountry = data.find(pages => pages.titulo === pais)
            document.getElementById('countryName').innerHTML = infoCountry.titulo;
            document.getElementById('content').innerHTML = "";
            data.map((article) => infoArticle(article.id)
            )
        })
    })


function infoArticle(id) {
        obtenerArticuloPorId(id).then(information => {
        document.getElementById('content').innerHTML += `<a href="https://es.wikipedia.org/?curid=${information.pageid}"><p class='information'>${information.extract}</p>`;
        console.log(information)
    })
}