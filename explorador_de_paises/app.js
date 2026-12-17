// 1. Seleccionamos los elementos HTML que vamos a modificar con el DOM.
const countriesBody = document.querySelector("#countriesBody");
const searchInput = document.querySelector("#searchInput");
const regionFilter = document.querySelector("#regionFilter");
const statusMessage = document.querySelector("#status");
const resultCount = document.querySelector("#resultCount");
const downloadButton = document.querySelector("#downloadJson");

// 2. Guardamos los datos originales y la instancia del gráfico.
let countries = [];
let populationChart = null;

// 3. Consultamos la API y convertimos la respuesta a nuestro formato JSON.
async function loadCountries() {
  try {
    statusMessage.textContent = "Cargando información desde REST Countries...";
    const response = await fetch(
      "https://raw.githubusercontent.com/mledoze/countries/master/countries.json"
);

    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    const data = await response.json();

    // Transformamos cada registro a un objeto sencillo para nuestra aplicación.
   countries = data.map((country) => ({
  codigo: country.cca3 || "N/D",
  pais: country.name?.common || "Sin nombre",
  capital: country.capital?.[0] || "Sin capital registrada",
  region: country.region || "Sin región",
  area: Number(country.area) || 0,
  bandera: country.cca2 
    ? `https://flagcdn.com/w40/${country.cca2.toLowerCase()}.png` 
    : "",
  simbolo: country.flag || ""
}));

    if (countries.length < 50) {
      throw new Error("La API devolvió menos de 50 registros. Intenta nuevamente.");
    }

    fillRegionOptions();
    searchInput.disabled = false;
    regionFilter.disabled = false;
    downloadButton.disabled = false;

    renderCountries(countries);
    createChart(countries);
    statusMessage.textContent = `Datos cargados correctamente: ${countries.length} países.`;
  } catch (error) {
    console.error(error);
    statusMessage.textContent =
      "No se pudieron cargar los datos. Revisa tu conexión e inténtalo de nuevo.";
    statusMessage.classList.add("error");
    countriesBody.innerHTML =
      '<tr><td colspan="6" class="empty">No hay datos disponibles.</td></tr>';
  }
}

// 4. Creamos las opciones del filtro a partir de las regiones recibidas.
function fillRegionOptions() {
  const regions = [...new Set(countries.map((country) => country.region))]
    .filter((region) => region !== "Sin región")
    .sort();

  regionFilter.innerHTML = '<option value="">Todas las regiones</option>';

  regions.forEach((region) => {
    const option = document.createElement("option");
    option.value = region;
    option.textContent = region;
    regionFilter.appendChild(option);
  });
}

// 5. Dibujamos las filas de la tabla usando createElement y textContent.
function renderCountries(list) {
  countriesBody.innerHTML = "";

  if (list.length === 0) {
    countriesBody.innerHTML =
      '<tr><td colspan="6" class="empty">No se encontraron países.</td></tr>';
  } else {
    list.forEach((country) => {
      const row = document.createElement("tr");

      const flagCell = document.createElement("td");
      if (country.bandera) {
        const flagImage = document.createElement("img");
        flagImage.src = country.bandera;
        flagImage.alt = `Bandera de ${country.pais}`;
        flagImage.width = 32;
        flagImage.loading = "lazy";
        flagCell.appendChild(flagImage);
      } else {
        flagCell.textContent = country.simbolo || "—";
        flagCell.className = "flag";
      }

      const values = [
  country.pais,
  country.capital,
  country.region,
  country.area.toLocaleString("es-ES")
];

      row.appendChild(flagCell);
      values.forEach((value) => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
      });

      countriesBody.appendChild(row);
    });
  }

  resultCount.textContent = `${list.length} de ${countries.length} países`;
}

// 6. Aplicamos juntos los dos filtros: búsqueda y región.
function applyFilters() {
  const searchText = searchInput.value.trim().toLocaleLowerCase("es");
  const selectedRegion = regionFilter.value;

  const filteredCountries = countries.filter((country) => {
    const matchesSearch =
      country.pais.toLocaleLowerCase("es").includes(searchText) ||
      country.capital.toLocaleLowerCase("es").includes(searchText);

    const matchesRegion =
      selectedRegion === "" || country.region === selectedRegion;

    return matchesSearch && matchesRegion;
  });

  renderCountries(filteredCountries);
  updateChart(filteredCountries);
}

// 7. Creamos el gráfico inicial con Chart.js.
function createChart(list) {
  const canvas = document.querySelector("#populationChart");

  populationChart = new Chart(canvas, {
    type: "bar",
    data: {
      labels: [],
      datasets: [{
        label: "Superficie (km²)",
        data: [],
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      indexAxis: "y",
      plugins: {
        legend: { display: true }
      },
      scales: {
        x: {
          beginAtZero: true,
          ticks: {
            callback: (value) => Number(value).toLocaleString("es-ES")
          }
        }
      }
    }
  });

  updateChart(list);
}

// 8. Actualizamos el gráfico cada vez que cambian los filtros.
function updateChart(list) {
  if (!populationChart) return;

  const topCountries = [...list]
    .sort((a, b) => b.area - a.area)
    .slice(0, 10);

  populationChart.data.labels = topCountries.map((country) => country.pais);
  populationChart.data.datasets[0].data =
    topCountries.map((country) => country.area);

  populationChart.update();
}

// 9. Descargamos los datos transformados en un archivo JSON.
function downloadJSON() {
  const jsonText = JSON.stringify(countries, null, 2);
  const file = new Blob([jsonText], { type: "application/json" });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");

  link.href = url;
  link.download = "paises.json";
  link.click();

  URL.revokeObjectURL(url);
}

// 10. Escuchamos los eventos de búsqueda, selección y descarga.
searchInput.addEventListener("input", applyFilters);
regionFilter.addEventListener("change", applyFilters);
downloadButton.addEventListener("click", downloadJSON);

// 11. Iniciamos la aplicación.
loadCountries();
