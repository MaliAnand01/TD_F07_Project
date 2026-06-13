const weatherByCountry = {
  JPN: {
    current: { temp: 22, condition: 'partly cloudy', humidity: 68, wind: 3.5, feelsLike: 21 },
    forecast: [
      { date: 'Sat, Jun 14', temp: 22, condition: 'partly cloudy' },
      { date: 'Sun, Jun 15', temp: 25, condition: 'sunny' },
      { date: 'Mon, Jun 16', temp: 19, condition: 'light rain' },
      { date: 'Tue, Jun 17', temp: 23, condition: 'cloudy' },
      { date: 'Wed, Jun 18', temp: 27, condition: 'sunny' },
    ],
  },
  FRA: {
    current: { temp: 18, condition: 'mostly sunny', humidity: 55, wind: 4.2, feelsLike: 17 },
    forecast: [
      { date: 'Sat, Jun 14', temp: 18, condition: 'mostly sunny' },
      { date: 'Sun, Jun 15', temp: 21, condition: 'sunny' },
      { date: 'Mon, Jun 16', temp: 16, condition: 'overcast' },
      { date: 'Tue, Jun 17', temp: 14, condition: 'showers' },
      { date: 'Wed, Jun 18', temp: 19, condition: 'partly cloudy' },
    ],
  },
  ITA: {
    current: { temp: 26, condition: 'sunny', humidity: 45, wind: 2.8, feelsLike: 27 },
    forecast: [
      { date: 'Sat, Jun 14', temp: 26, condition: 'sunny' },
      { date: 'Sun, Jun 15', temp: 28, condition: 'hot and sunny' },
      { date: 'Mon, Jun 16', temp: 25, condition: 'partly cloudy' },
      { date: 'Tue, Jun 17', temp: 23, condition: 'cloudy' },
      { date: 'Wed, Jun 18', temp: 27, condition: 'sunny' },
    ],
  },
  USA: {
    current: { temp: 24, condition: 'clear sky', humidity: 50, wind: 3.1, feelsLike: 24 },
    forecast: [
      { date: 'Sat, Jun 14', temp: 24, condition: 'clear sky' },
      { date: 'Sun, Jun 15', temp: 26, condition: 'sunny' },
      { date: 'Mon, Jun 16', temp: 22, condition: 'partly cloudy' },
      { date: 'Tue, Jun 17', temp: 20, condition: 'thunderstorms' },
      { date: 'Wed, Jun 18', temp: 25, condition: 'sunny' },
    ],
  },
  BRA: {
    current: { temp: 30, condition: 'hot and humid', humidity: 82, wind: 2.0, feelsLike: 35 },
    forecast: [
      { date: 'Sat, Jun 14', temp: 30, condition: 'hot and humid' },
      { date: 'Sun, Jun 15', temp: 28, condition: 'tropical showers' },
      { date: 'Mon, Jun 16', temp: 29, condition: 'partly cloudy' },
      { date: 'Tue, Jun 17', temp: 31, condition: 'sunny' },
      { date: 'Wed, Jun 18', temp: 27, condition: 'thunderstorms' },
    ],
  },
  IND: {
    current: { temp: 35, condition: 'haze', humidity: 60, wind: 4.5, feelsLike: 39 },
    forecast: [
      { date: 'Sat, Jun 14', temp: 35, condition: 'haze' },
      { date: 'Sun, Jun 15', temp: 37, condition: 'sunny' },
      { date: 'Mon, Jun 16', temp: 34, condition: 'partly cloudy' },
      { date: 'Tue, Jun 17', temp: 32, condition: 'light rain' },
      { date: 'Wed, Jun 18', temp: 36, condition: 'hot' },
    ],
  },
  AUS: {
    current: { temp: 15, condition: 'cool and breezy', humidity: 62, wind: 6.5, feelsLike: 13 },
    forecast: [
      { date: 'Sat, Jun 14', temp: 15, condition: 'cool and breezy' },
      { date: 'Sun, Jun 15', temp: 13, condition: 'overcast' },
      { date: 'Mon, Jun 16', temp: 11, condition: 'light rain' },
      { date: 'Tue, Jun 17', temp: 14, condition: 'partly cloudy' },
      { date: 'Wed, Jun 18', temp: 17, condition: 'sunny' },
    ],
  },
  EGY: {
    current: { temp: 33, condition: 'dry and sunny', humidity: 30, wind: 5.0, feelsLike: 34 },
    forecast: [
      { date: 'Sat, Jun 14', temp: 33, condition: 'dry and sunny' },
      { date: 'Sun, Jun 15', temp: 35, condition: 'hot' },
      { date: 'Mon, Jun 16', temp: 34, condition: 'sunny' },
      { date: 'Tue, Jun 17', temp: 32, condition: 'partly cloudy' },
      { date: 'Wed, Jun 18', temp: 36, condition: 'scorching' },
    ],
  },
  MEX: {
    current: { temp: 27, condition: 'warm and sunny', humidity: 55, wind: 3.2, feelsLike: 29 },
    forecast: [
      { date: 'Sat, Jun 14', temp: 27, condition: 'warm and sunny' },
      { date: 'Sun, Jun 15', temp: 29, condition: 'sunny' },
      { date: 'Mon, Jun 16', temp: 25, condition: 'partly cloudy' },
      { date: 'Tue, Jun 17', temp: 23, condition: 'showers' },
      { date: 'Wed, Jun 18', temp: 28, condition: 'sunny' },
    ],
  },
  THA: {
    current: { temp: 31, condition: 'tropical heat', humidity: 80, wind: 2.3, feelsLike: 36 },
    forecast: [
      { date: 'Sat, Jun 14', temp: 31, condition: 'tropical heat' },
      { date: 'Sun, Jun 15', temp: 30, condition: 'partly cloudy' },
      { date: 'Mon, Jun 16', temp: 28, condition: 'scattered showers' },
      { date: 'Tue, Jun 17', temp: 29, condition: 'humid' },
      { date: 'Wed, Jun 18', temp: 32, condition: 'sunny' },
    ],
  },
  DEU: {
    current: { temp: 16, condition: 'overcast', humidity: 70, wind: 5.5, feelsLike: 14 },
    forecast: [
      { date: 'Sat, Jun 14', temp: 16, condition: 'overcast' },
      { date: 'Sun, Jun 15', temp: 18, condition: 'partly cloudy' },
      { date: 'Mon, Jun 16', temp: 14, condition: 'drizzle' },
      { date: 'Tue, Jun 17', temp: 12, condition: 'rainy' },
      { date: 'Wed, Jun 18', temp: 17, condition: 'partly cloudy' },
    ],
  },
  GBR: {
    current: { temp: 14, condition: 'light drizzle', humidity: 78, wind: 6.0, feelsLike: 12 },
    forecast: [
      { date: 'Sat, Jun 14', temp: 14, condition: 'light drizzle' },
      { date: 'Sun, Jun 15', temp: 16, condition: 'partly cloudy' },
      { date: 'Mon, Jun 16', temp: 13, condition: 'overcast' },
      { date: 'Tue, Jun 17', temp: 11, condition: 'heavy rain' },
      { date: 'Wed, Jun 18', temp: 15, condition: 'cloudy' },
    ],
  },
  CAN: {
    current: { temp: 12, condition: 'partly cloudy', humidity: 65, wind: 4.8, feelsLike: 10 },
    forecast: [
      { date: 'Sat, Jun 14', temp: 12, condition: 'partly cloudy' },
      { date: 'Sun, Jun 15', temp: 15, condition: 'sunny' },
      { date: 'Mon, Jun 16', temp: 10, condition: 'showers' },
      { date: 'Tue, Jun 17', temp: 8, condition: 'cold and cloudy' },
      { date: 'Wed, Jun 18', temp: 14, condition: 'partly cloudy' },
    ],
  },
  ZAF: {
    current: { temp: 17, condition: 'mild', humidity: 52, wind: 3.8, feelsLike: 16 },
    forecast: [
      { date: 'Sat, Jun 14', temp: 17, condition: 'mild' },
      { date: 'Sun, Jun 15', temp: 19, condition: 'sunny' },
      { date: 'Mon, Jun 16', temp: 15, condition: 'partly cloudy' },
      { date: 'Tue, Jun 17', temp: 14, condition: 'overcast' },
      { date: 'Wed, Jun 18', temp: 18, condition: 'clear' },
    ],
  },
  TUR: {
    current: { temp: 24, condition: 'warm and sunny', humidity: 50, wind: 4.0, feelsLike: 25 },
    forecast: [
      { date: 'Sat, Jun 14', temp: 24, condition: 'warm and sunny' },
      { date: 'Sun, Jun 15', temp: 26, condition: 'sunny' },
      { date: 'Mon, Jun 16', temp: 23, condition: 'partly cloudy' },
      { date: 'Tue, Jun 17', temp: 21, condition: 'breezy' },
      { date: 'Wed, Jun 18', temp: 25, condition: 'sunny' },
    ],
  },
  NLD: {
    current: { temp: 15, condition: 'breezy and overcast', humidity: 72, wind: 7.2, feelsLike: 13 },
    forecast: [
      { date: 'Sat, Jun 14', temp: 15, condition: 'breezy' },
      { date: 'Sun, Jun 15', temp: 17, condition: 'partly cloudy' },
      { date: 'Mon, Jun 16', temp: 13, condition: 'light rain' },
      { date: 'Tue, Jun 17', temp: 12, condition: 'overcast' },
      { date: 'Wed, Jun 18', temp: 16, condition: 'partly cloudy' },
    ],
  },
  ESP: {
    current: { temp: 28, condition: 'hot and sunny', humidity: 40, wind: 3.5, feelsLike: 30 },
    forecast: [
      { date: 'Sat, Jun 14', temp: 28, condition: 'hot and sunny' },
      { date: 'Sun, Jun 15', temp: 31, condition: 'scorching' },
      { date: 'Mon, Jun 16', temp: 27, condition: 'sunny' },
      { date: 'Tue, Jun 17', temp: 25, condition: 'partly cloudy' },
      { date: 'Wed, Jun 18', temp: 29, condition: 'sunny' },
    ],
  },
  ARG: {
    current: { temp: 10, condition: 'cool and windy', humidity: 60, wind: 8.0, feelsLike: 7 },
    forecast: [
      { date: 'Sat, Jun 14', temp: 10, condition: 'cool and windy' },
      { date: 'Sun, Jun 15', temp: 12, condition: 'partly cloudy' },
      { date: 'Mon, Jun 16', temp: 8, condition: 'overcast' },
      { date: 'Tue, Jun 17', temp: 9, condition: 'drizzle' },
      { date: 'Wed, Jun 18', temp: 13, condition: 'clear' },
    ],
  },
  KOR: {
    current: { temp: 20, condition: 'partly cloudy', humidity: 65, wind: 3.8, feelsLike: 19 },
    forecast: [
      { date: 'Sat, Jun 14', temp: 20, condition: 'partly cloudy' },
      { date: 'Sun, Jun 15', temp: 23, condition: 'sunny' },
      { date: 'Mon, Jun 16', temp: 21, condition: 'light rain' },
      { date: 'Tue, Jun 17', temp: 19, condition: 'overcast' },
      { date: 'Wed, Jun 18', temp: 22, condition: 'partly cloudy' },
    ],
  },
  CHN: {
    current: { temp: 26, condition: 'hazy', humidity: 72, wind: 4.2, feelsLike: 28 },
    forecast: [
      { date: 'Sat, Jun 14', temp: 26, condition: 'hazy' },
      { date: 'Sun, Jun 15', temp: 28, condition: 'partly cloudy' },
      { date: 'Mon, Jun 16', temp: 25, condition: 'overcast' },
      { date: 'Tue, Jun 17', temp: 23, condition: 'light rain' },
      { date: 'Wed, Jun 18', temp: 27, condition: 'partly sunny' },
    ],
  },
};

const defaultWeather = {
  current: { temp: 20, condition: 'partly cloudy', humidity: 60, wind: 3.0, feelsLike: 19 },
  forecast: [
    { date: 'Sat, Jun 14', temp: 20, condition: 'partly cloudy' },
    { date: 'Sun, Jun 15', temp: 22, condition: 'sunny' },
    { date: 'Mon, Jun 16', temp: 18, condition: 'overcast' },
    { date: 'Tue, Jun 17', temp: 17, condition: 'light rain' },
    { date: 'Wed, Jun 18', temp: 21, condition: 'partly cloudy' },
  ],
};

export function getWeatherForCountry(cca3) {
  return weatherByCountry[cca3] || defaultWeather;
}
