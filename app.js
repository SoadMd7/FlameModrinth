
const API = "https://api.modrinth.com/v2";

const categories = {
  "All": null,
  "Mods": "mod",
  "Plugins": "plugin",
  "Shaders": "shader",
  "Resource Packs": "resourcepack",
  "Modpacks": "modpack"
};

let activeCategory = "All";
let searchTerm = "";
let loading = false;

const grid = document.getElementById("projectGrid");
const empty = document.getElementById("emptyMessage");
const input = document.getElementById("searchInput");
const sort = document.getElementById("sortSelect");

function formatDownloads(n) {
  return new Intl.NumberFormat("en", {
    notation: "compact"
  }).format(n || 0);
}

function makeCard(project) {
  const card = document.createElement("article");
  card.className = "project-card";

  const icon = document.createElement("div");
  icon.className = "project-icon";

  if (project.icon_url) {
    const img = document.createElement("img");
    img.src = project.icon_url;
    img.alt = "";
    img.width = 52;
    img.height = 52;
    img.style.borderRadius = "12px";
    img.onerror = () => img.replaceWith(
      document.createTextNode("🔥")
    );
    icon.appendChild(img);
  } else {
    icon.textContent = "🔥";
  }

  const title = document.createElement("h3");
  title.textContent = project.title;

  const description = document.createElement("p");
  description.textContent = project.description || "No description.";

  const meta = document.createElement("div");
  meta.className = "project-meta";

  const author = document.createElement("span");
  author.textContent = "👤 " + project.author;

  const downloads = document.createElement("span");
  downloads.textContent = "⬇ " + formatDownloads(project.downloads);

  meta.append(author, downloads);
  card.append(icon, title, description, meta);

  card.addEventListener("click", () => {
  window.location.href =
    "project.html?id=" + encodeURIComponent(project.project_id);
});
    const type = project.project_type;
    const slug = project.slug;

    if (slug && ["mod", "plugin", "shader", "modpack", "resourcepack"].includes(type)) {
      window.open(
        "https://modrinth.com/" + type + "/" + encodeURIComponent(slug),
        "_blank",
        "noopener"
      );
    }
  });

  return card;
}

async function loadProjects() {
  if (loading) return;
  loading = true;

  grid.innerHTML = "";
  empty.hidden = true;

  const message = document.createElement("p");
  message.className = "empty";
  message.textContent = "Loading projects...";
  grid.appendChild(message);

  try {
    const params = new URLSearchParams();

    params.set("query", searchTerm);
    params.set("limit", "30");
    params.set("index", sort.value === "newest" ? "newest" : "downloads");

    const selected = categories[activeCategory];

    if (selected) {
      const facet = selected === "plugin"
        ? "all_project_types:plugin"
        : "project_type:" + selected;

      params.set("facets", JSON.stringify([[facet]]));
    }

    const response = await fetch(
      API + "/search?" + params.toString()
    );

    if (!response.ok) {
      throw new Error("API error: " + response.status);
    }

    const data = await response.json();

    grid.innerHTML = "";

    if (!data.hits || data.hits.length === 0) {
      empty.hidden = false;
      return;
    }

    data.hits.forEach(project => {
      grid.appendChild(makeCard(project));
    });

  } catch (error) {
    grid.innerHTML = "";

    const message = document.createElement("p");
    message.className = "empty";
    message.textContent =
      "Could not load projects. Check your internet and try again.";

    grid.appendChild(message);
    console.error(error);

  } finally {
    loading = false;
  }
}

let searchTimer;

input.addEventListener("input", () => {
  searchTerm = input.value.trim();

  clearTimeout(searchTimer);

  searchTimer = setTimeout(loadProjects, 500);
});

document.getElementById("searchBtn").addEventListener("click", () => {
  searchTerm = input.value.trim();
  loadProjects();
  document.getElementById("discover").scrollIntoView();
});

document.querySelectorAll(".category").forEach(button => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;

    document.querySelectorAll(".category").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");
    loadProjects();
  });
});

sort.addEventListener("change", loadProjects);

document.getElementById("themeBtn").addEventListener("click", () => {
  document.body.classList.toggle("light");

  document.getElementById("themeBtn").textContent =
    document.body.classList.contains("light") ? "☾" : "☀";
});

loadProjects();
