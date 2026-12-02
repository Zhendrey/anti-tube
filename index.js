import DOM from "./js/DOM.js";
import { handleSearch } from "./js/functions.js";

//DOM elements
const searchButton = DOM.searchButton;
const searchInput = DOM.searchInput;
let inputValue = searchInput.textContent;


//create a global URL api object
const url = new URL(window.location.href);


//event listeners
searchInput.addEventListener("input", function(e){
    const value = e.target.value;
    inputValue = value;
});

searchButton.addEventListener("click", (e)=>handleSearch(e, url, inputValue));
window.addEventListener("keyup", function(e){
    if(e.key == "Enter")
    {
        if(e.target.tagName == "INPUT" || e.target.tagName == "A")
        {
            handleSearch(e, url, inputValue);
        }
    }
})