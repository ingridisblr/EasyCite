const btn = document.getElementById('search-btn');
const input = document.getElementById('search-input');
const main = document.querySelector('main');

// local onde os resultados vão aparecer
const lista = document.createElement('div');
main.appendChild(lista);

btn.onclick = async () => {
    if (!input.value) return alert("Digite um tema!");
    
    lista.innerHTML = "<p style='color:white'>Buscando...</p>";

    try {
        const res = await fetch(`https://api.semanticscholar.org/graph/v1/paper/search?query=${input.value}&limit=5&fields=title,authors,year`);
        const data = await res.json();

        lista.innerHTML = ""; // Limpa o "Buscando..."

        data.data.forEach(artigo => {
            const autor = artigo.authors[0]?.name || "Autor desconhecido";
            const citação = `${autor} (${artigo.year || 's.d.'}). ${artigo.title}.`;
            const card = document.createElement('div');
            card.style = "background:white; color:#333; padding:15px; border-radius:10px; margin-top:15px;";
            card.innerHTML = `
                <h3 style="font-size:1.1rem">${artigo.title}</h3>
                <div style="background:#eee; padding:10px; margin-top:10px; cursor:pointer; border-left:4px solid #ff851b" 
                     onclick="navigator.clipboard.writeText('${citação}'); alert('Copiado!')">
                    ${citação}
                </div>
                <small>Clique acima para copiar</small>
            `;
            lista.appendChild(card);
        });
    } catch (erro) {
        lista.innerHTML = "<p style='color:white'>Erro ao buscar.</p>";
    }
};