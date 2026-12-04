import videos from "./js/data.js";
import DOM from "./js/DOM.js";
import { handleSearch } from "./js/functions.js";


//DOM elements
const loadingScreen = DOM.loadingScreen;
const errorScreen = DOM.errorScreen;
const searchButton = DOM.searchButton;
const searchInput = DOM.searchInput;
let inputValue = searchInput.textContent;


//create a fake delayed promise to allow the loading state to render
//until the promise is resolved (you can use async/await)
const videosLoaded = new Promise((res,rej)=>{
    setTimeout(() => {
        res(videos);
        // rej(new Error("Failed to load videos"))
    }, 3500);
})

async function loadVideos()
{
    try
    {
        const videos = await videosLoaded;
        console.log("videos are up");
        return videos;
    }catch(err)
    {
        console.error(err.message);
        return err.message;
    }
}

const vids = await loadVideos();
if(typeof vids == "object"){
    loadingScreen.classList.add("removed");
}else 
{
    const err = vids;
    errorScreen.classList.add("appeared");
    errorScreen.querySelector(".error__title").textContent = err;
}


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