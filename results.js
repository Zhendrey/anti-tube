import { 
    handleSearch, 
    renderVideos,
    filterVideos,
} from "./js/functions.js";
import DOM from "./js/DOM.js";
import videos from "./js/data.js";


//DOM ELEMENTS
const resultsContent = DOM.resultsContent;
const searchButton = DOM.searchButton;
const searchInput = DOM.searchInput;


//implementation (temporary solution)
const url = new URL(window.location.href);
const inputText = url.searchParams.get("input");
searchInput.value = inputText;

//render the videos as soon as the page is loaded
renderVideos(filterVideos(videos, inputText));

//dynamic video render (temporary solution)
searchInput.addEventListener("input", function(e){
    resultsContent.innerHTML = "";
    renderVideos(filterVideos(videos, e.target.value));
});

searchButton.addEventListener("click", (e)=>handleSearch(e,url,inputValue))