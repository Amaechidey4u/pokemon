const pokemonInput = document.getElementById("pokemonInput");
const searchBtn = document.getElementById("searchBtn");
const pokemonResult = document.getElementById("pokemonResult");

searchBtn.addEventListener("click", getPokemon);

async function getPokemon() {
  const pokemonName = pokemonInput.value.toLowerCase().trim();

  if (!pokemonName) {
    pokemonResult.innerHTML = "Please enter a Pokemon name.";
    return;
  }

  try {
    pokemonResult.innerHTML = "Loading...";

    const apiURL = `https://pokeapi.co/api/v2/pokemon/${pokemonName}`;

    const response = await fetch(apiURL);

    if (!response.ok) {
      throw new Error("Pokemon not found!");
    }

    const data = await response.json();

    const pokemonImage =
      data.sprites.other["official-artwork"].front_default ||
      data.sprites.front_default;

    pokemonResult.innerHTML = `
  <div class="pokemon-card">

    <div class="pokemon-image">
      <img src="${pokemonImage}" alt="${data.name}">
    </div>

    <div class="pokemon-info">

      <h2>${data.name.toUpperCase()}</h2>

      <span class="pokemon-id">
        #${String(data.id).padStart(3, "0")}
      </span>

      <div class="pokemon-details">
        <div class="detail">
          <span>Height</span>
          <strong>${data.height / 10} m</strong>
        </div>

        <div class="detail">
          <span>Weight</span>
          <strong>${data.weight / 10} kg</strong>
        </div>
      </div>

      <div class="pokemon-types">
        <h3>Type</h3>
        <p>
          ${data.types.map((item) => item.type.name).join(", ")}
        </p>
      </div>

      <div class="pokemon-abilities">
        <h3>Abilities</h3>
        <p>
          ${data.abilities.map((item) => item.ability.name).join(", ")}
        </p>
      </div>

    </div>
  </div>
`;
  } catch (error) {
    pokemonResult.innerHTML = error.message;
  }
}
