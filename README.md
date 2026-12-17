# Explorador de países

## Descripción
Aplicación web que consulta información de países mediante una API pública, transforma los resultados a objetos JSON y permite explorarlos en una tabla dinámica, aplicar filtros y visualizar población mediante un gráfico.

## Fuente del dataset
REST Countries API: https://restcountries.com/

Endpoint utilizado:
`https://restcountries.com/v3.1/all?fields=name,capital,region,population,area,flags,cca3`

La aplicación comprueba que se hayan recibido al menos 50 registros. Los datos se descargan desde la API al abrir la aplicación. El botón **Descargar JSON** permite guardar una copia local como `paises.json`.

## Tecnologías
- HTML5
- CSS3
- JavaScript
- DOM
- Fetch API
- Chart.js

## Archivos
- `index.html`: estructura de la página.
- `styles.css`: estilos y diseño adaptable.
- `app.js`: consulta de datos, filtros, tabla, eventos y gráfico.

## Cómo ejecutar
1. Descarga o clona el repositorio.
2. Abre la carpeta en Visual Studio Code.
3. Instala la extensión Live Server.
4. Haz clic derecho sobre `index.html`.
5. Selecciona **Open with Live Server**.
6. Espera a que se carguen los países.

No abras el archivo con doble clic: utiliza Live Server.

## Funcionalidades
1. Consulta los datos con `fetch()`.
2. Transforma la respuesta de la API a objetos JSON.
3. Genera filas de tabla dinámicamente con `createElement()`.
4. Busca por nombre de país o capital.
5. Filtra por región.
6. Actualiza el contador y el gráfico al aplicar filtros.
7. Descarga los datos en formato JSON.

## Autor
Keyla Pinto.

## Fechas
17/12/2026


## Captura de pantalla
![Captura de la aplicación](captura.png)
