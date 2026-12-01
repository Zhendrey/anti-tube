import { formatText, handleSearch, normalizeText } from "./index.js";
import { videos } from "./index.js";


//render videos on the search page
const resultsContent = document.querySelector("div.results__content");

//render a single video from the search page
function renderVideo(video)
{
    const videoElement = 
    `
    <article id="video-${video.id}" class="results__video video">
        <div class="video__container">
            <a target="_blank" href="${video.link}" class="video__thumbnail">
                <img src="${video.thumbnail}" alt="${video.author} - &quot;${video.title}&quot;">
            </a>
            <div class="video__body">
                <h2 class="video__title">${video.title}</h2>
                <p class="video__author"><span>By: </span> <em>${video.author}</em></p>
                <div class="video__stats">
                    <div class="video__like-ratio">
                        <div class="video__like-measure">
                            <img src="./assets/images/thumb-up.svg" alt="Thumbs up">
                            ${video.stats?.likes.toLocaleString()}
                        </div>
                        <div class="video__like-measure">
                            <img src="./assets/images/thumb-down.svg" alt="Thumbs down">
                            ${video.stats?.dislikes.toLocaleString()}
                        </div>
                    </div>
                    <span> | </span>
                    <span class="video__views">${video.stats?.watches.toLocaleString()} watched</span>
                </div>
            </div>
        </div>
    </article>
    `;
    resultsContent.insertAdjacentHTML("beforeend", videoElement);
}

//hide a single LOADED video
function hideVideo(videoId)
{
    const removedVideo = document.querySelector(`article[id="video-${videoId}"]`);
    removedVideo.classList.remove("active");
}

//show a single LOADED video
function showVideo(videoId)
{
    const removedVideo = document.querySelector(`article[id="video-${videoId}"]`);
    removedVideo.classList.add("active");
}


const renderVideos = (videos) => videos.forEach((video)=>renderVideo(video));


//FILTERING LOGIC
function filterVideos(videos, value)
{
    const formatedValue = normalizeText(formatText(value));
    return videos.filter((video)=>{
        const formatedTitle = normalizeText(formatText(video.title));
        return formatedTitle.includes(formatedValue);
    });
}


//implementation (temporary solution)
const url = new URL(location.href);
const inputText = url.searchParams.get("input");
const searchButton = document.querySelector("a.search__button");
const searchInput = document.querySelector(".search__input input");
searchInput.value = inputText;

//render the videos as soon as the page is loaded
renderVideos(filterVideos(videos, inputText));

let inputValue = "";
//dynamic video render (temporary solution)
searchInput.addEventListener("input", function(e){
    resultsContent.innerHTML = "";
    inputValue = e.target.value;
    renderVideos(filterVideos(videos, inputValue));
});

searchButton.addEventListener("click", (e)=>handleSearch(e,url,inputValue))