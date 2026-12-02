//formatting function
export const formatText = (s) => s.trim().replace(/\s+/g, ' ');

//normalizing function
export const normalizeText = (s) => s.toLowerCase();

//handle search input
export function handleSearch(e, urlObj, value)
{
    e.preventDefault();
    urlObj.pathname = "/results.html";
    urlObj.search = `?input=${value}`;
    window.location.href = urlObj.toString();
}

//render a single video from the search page
export function renderVideo(video)
{
    const resultsContent = document.querySelector(".results__content");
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
export function hideVideo(videoId)
{
    const removedVideo = document.querySelector(`article[id="video-${videoId}"]`);
    removedVideo.classList.remove("active");
}

//show a single LOADED video
export function showVideo(videoId)
{
    const removedVideo = document.querySelector(`article[id="video-${videoId}"]`);
    removedVideo.classList.add("active");
}

//render multiple videos using renderVideo() function
export const renderVideos = (videos) => videos.forEach((video)=>renderVideo(video));

//FILTERING LOGIC
export function filterVideos(videos, value)
{
    const formatedValue = normalizeText(formatText(value));
    return videos.filter((video)=>{
        const formatedTitle = normalizeText(formatText(video.title));
        return formatedTitle.includes(formatedValue);
    });
}