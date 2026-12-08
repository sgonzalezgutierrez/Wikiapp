const WIKIAPI = 'https://wikipedia-api1.p.rapidapi.com/get_page?page_name=Federal_Republic_of_Germany&lang=en'

const options = {
    headers: {
       'x-rapidapi-host' : 'wikipedia-api1.p.rapidapi.com',
        'x-rapidapi-key' : 'fabedbb1acmsh2def3c9e7d7e599p158e20jsnd7917b924392'
    }
}

fetch(WIKIAPI, options)
    .then(res => res.json())
    .then((data) => console.log(data))
    .catch((error) => console.error("Error:", error));

