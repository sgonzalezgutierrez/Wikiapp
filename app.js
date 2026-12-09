document
    .getElementById("comboboxPais")
    .addEventListener('change', function (event){
       obtenerArticulosPorPais('Uruguay', 10).then(data => {
            document.getElementById('content').innerHTML = data[1].id;
    })
    })
