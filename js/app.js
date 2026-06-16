document.addEventListener('DOMContentLoaded', () => {
    cargarCategorias();

    document.getElementById('categorias').addEventListener('change', (event) => {
        cargarRecetas(event.target.value);
    });
});

function cargarCategorias() {
    const categorias = document.getElementById('categorias');

    fetch('https://dummyjson.com/recipes/tags')
        .then(respuesta => respuesta.json())
        .then(datos => {

            datos.forEach(categoria => {
                categorias.appendChild(
                    new Option(categoria, categoria)
                );
            });

            cargarRecetas(datos[0]);
        })
        .catch(error => {
            console.log(error);
        });
}

function cargarRecetas(categoria) {

    const listaRecetas = document.getElementById('listaRecetas');

    fetch(`https://dummyjson.com/recipes/tag/${categoria}`)
        .then(respuesta => respuesta.json())
        .then(datos => {

            listaRecetas.innerHTML = '';

            datos.recipes.forEach(receta => {

                const tarjeta = document.createElement('div');
                tarjeta.classList.add('card');

                tarjeta.innerHTML = `
                    <img src="${receta.image}" alt="${receta.name}">
                    <div class="card-body">
                        <h3>${receta.name}</h3>
                        <h4>Ingredientes</h4>
                        <ul>
                            ${receta.ingredients
                                .map(ingrediente => `<li>${ingrediente}</li>`)
                                .join('')}
                        </ul>
                        <h4>Instructions</h4>
                        <ol>
                            ${receta.instructions
                                .map(instruccion => `<li>${instruccion}</li>`)
                                .join('')}
                        </ol>
                        <div class="info-receta">
                            <p><strong>Cuisine:</strong> ${receta.cuisine}</p>
                            <p><strong>Calories Per Serving:</strong>
                                ${receta.caloriesPerServing}
                            </p>
                            <p><strong>Cook Time Minutes:</strong>
                                ${receta.cookTimeMinutes}
                            </p>
                            <p><strong>Prep Time Minutes:</strong>
                                ${receta.prepTimeMinutes}
                            </p>
                            <p><strong>Tags:</strong>
                                ${receta.tags.join(', ')}
                            </p>
                        </div>
                    </div>
                `;
                listaRecetas.appendChild(tarjeta);
            });
        })
        .catch(error => {
            console.log(error);
        });
}