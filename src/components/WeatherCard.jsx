function WeatherCard({ weather }) {
  return (
    <div className="mt-8 text-center">

      <h2 className="text-3xl font-bold">
        {weather.name}
      </h2>

      <p className="text-gray-300">
        {weather.sys.country}
      </p>

      <img
        src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
        alt="weather icon"
        className="mx-auto"
      />

      <h1 className="text-6xl font-bold">
        {Math.round(weather.main.temp)}°
      </h1>

      <p className="capitalize text-lg">
        {weather.weather[0].description}
      </p>

      <div className="grid grid-cols-2 gap-4 mt-6">

        <div className="bg-white/10 p-4 rounded-xl">
          <h3>Humidity</h3>
          <p>{weather.main.humidity}%</p>
        </div>

        <div className="bg-white/10 p-4 rounded-xl">
          <h3>Wind</h3>
          <p>{weather.wind.speed} m/s</p>
        </div>

      </div>

    </div>
  )
}

export default WeatherCard