import axios from 'axios';

const BASE = 'https://www.themealdb.com/api/json/v1/1';

export const searchMeals = (query) =>
  axios.get(`${BASE}/search.php?s=${encodeURIComponent(query)}`);

export const getMealById = (id) =>
  axios.get(`${BASE}/lookup.php?i=${id}`);

export const getRandomMeal = () =>
  axios.get(`${BASE}/random.php`);

export const getCategories = () =>
  axios.get(`${BASE}/categories.php`);

export const filterByCategory = (cat) =>
  axios.get(`${BASE}/filter.php?c=${encodeURIComponent(cat)}`);

export const filterByIngredient = (ing) =>
  axios.get(`${BASE}/filter.php?i=${encodeURIComponent(ing)}`);

export const filterByArea = (area) =>
  axios.get(`${BASE}/filter.php?a=${encodeURIComponent(area)}`);

export const listAreas = () =>
  axios.get(`${BASE}/list.php?a=list`);

export const listIngredients = () =>
  axios.get(`${BASE}/list.php?i=list`);

export const searchByFirstLetter = (letter) =>
  axios.get(`${BASE}/search.php?f=${letter}`);
