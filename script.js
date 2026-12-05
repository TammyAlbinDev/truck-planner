const citySelect = document.getElementById("city");
const daysBox = document.getElementById("days");
const forecastButton = document.getElementById("forecast-btn");
const statusText = document.getElementById("status");
const results = document.getElementById("results");

async function getForecast() {
  results.textContent = "";
  statusText.textContent = "Loading forecast...";
  
  const url = "https://api.open-meteo.com/v1/forecast?" +
    citySelect.value +
    "&daily=temperature_2m_max,precipitation_probability_max" +
    "&temperature_unit=fahrenheit&timezone=auto" +
    "&forecast_days=" + daysBox.value;

  console.log(url);
  
    try {

  const response = await fetch(url);

if (!response.ok) {
  statusText.textContent = "Could not get forecast. Please try again.";
  return;
}

const data = await response.json();

  console.log(data);
    results.textContent = "";

  for (let i = 0; i < data.daily.time.length; i++) {
    const item = document.createElement("li");
    item.className = "list-group-item";

    item.textContent = data.daily.time[i] +
      ": high " + data.daily.temperature_2m_max[i] +
      "°F, " + data.daily.precipitation_probability_max[i] +
      "% chance of rain";

    results.appendChild(item);
  }
  statusText.textContent = data.daily.time.length + "-day forecast";

} catch (error) {
    statusText.textContent = "Could not get forecast. Please try again.";
    console.error(error);
  }
}


forecastButton.addEventListener("click", getForecast);