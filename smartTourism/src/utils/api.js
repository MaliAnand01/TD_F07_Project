import countries from '../data/countries';
import { getWeatherForCountry } from '../data/weather';
import { getAttractionsForCountry } from '../data/attractions';

export function getAllCountries() {
  return countries;
}

export function searchCountries(query) {
  const q = query.toLowerCase();
  return countries.filter(c =>
    c.name.common.toLowerCase().includes(q) ||
    c.region.toLowerCase().includes(q) ||
    (c.subregion || '').toLowerCase().includes(q) ||
    (c.capital?.[0] || '').toLowerCase().includes(q)
  );
}

export function getCountryByCode(code) {
  return countries.find(c => c.cca3 === code) || null;
}

export function getWeatherForCode(cca3) {
  return getWeatherForCountry(cca3);
}

export function getAttractionsForCode(cca3) {
  return getAttractionsForCountry(cca3);
}
