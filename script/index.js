function loadCategories() {
  fetch("https://openapi.programming-hero.com/api/phero-tube/categories")
    .then((res) => res.json())
    .then((data) => displayCategories(data.categories));
}

function displayCategories(categories) {
  const categoryContainer = document.getElementById("category-container");
  for (const category of categories) {
    const div = document.createElement("div");
    div.innerHTML = `
    <button class="btn btn-sm hover:bg-[#FF1F3D] hover:text-white font-medium">${category.category}</button>
    `;
    categoryContainer.appendChild(div);
  }
}

function loadVideos() {
  fetch("https://openapi.programming-hero.com/api/phero-tube/videos")
    .then((res) => res.json())
    .then((data) => displayVideos(data.videos));
}

function displayVideos(videos) {
  const videoContainer = document.getElementById("video-container");
  for (const video of videos) {
    console.log(video);
    const div = document.createElement("div");
    div.innerHTML = `
    <div class="card w-full bg-base-100 shadow-xl">
      <figure class="relative overflow-hidden h-52 rounded-lg">
        <img
          class="w-full min-h-52 rounded-lg object-cover"
          src="${video.thumbnail}"
          alt=""
        />
        <p
          class="absolute bottom-2 right-2 bg-black text-white text-sm py-1 px-2 rounded-md"
        >
          ${video?.others?.posted_date}
        </p>
      </figure>
      <div class="py-5 px-1">
        <div class="flex gap-5 items-start">
          <div class="avatar">
            <div
              class="ring-primary ring-offset-base-100 w-12 rounded-full ring-2 ring-offset-2"
            >
              <img src="${video.authors[0].profile_picture}" />
            </div>
          </div>
          <div class="space-y-1">
            <h2 class="font-bold">${video.title}</h2>
            <div class="flex">
              <p class="">${video.authors[0].profile_name}</p>
            </div>
            <p class="font-semibold">${video.others.views}</p>
          </div>
        </div>
      </div>
    </div>
    `;
    videoContainer.appendChild(div);
  }
}

loadCategories();
loadVideos();
