const output = document.getElementById("output");
const city = document.getElementById("city");
const button = document.getElementById("fetch-btn");

async function fetchWeather(lat, lon) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

  output.textContent = "Loading weather…";
  button.disabled = true;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Request failed with HTTP status ${response.status}`);
    }

    const data = await response.json();
    const current = data.current_weather;

    if (
      typeof current?.temperature !== "number" ||
      typeof current?.windspeed !== "number"
    ) {
      throw new Error("The server sent an unexpected data format");
    }

    output.textContent = `Temperature: ${current.temperature} °C\nWind speed: ${current.windspeed} km/h`;
  } catch (error) {
    output.textContent = `Could not load the weather. ${error.message}.`;
  } finally {
    button.disabled = false;
  }
}

button.addEventListener("click", () => {
  const [lat, lon] = city.value.split(",");
  fetchWeather(lat, lon);
});
