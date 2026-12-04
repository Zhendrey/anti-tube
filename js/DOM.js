const searchInput = document.querySelector(".search__input input");
const searchButton = document.querySelector("a.search__button");
const resultsContent = document.querySelector(".results__content");
const loadingScreen = document.querySelector("section.loading");
const errorScreen = document.querySelector("section.error");

//DOM Object (collection of all dom elements used across the js files)
const DOM = {searchInput, searchButton, resultsContent, loadingScreen, errorScreen};
export default DOM;