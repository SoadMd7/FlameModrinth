
const projects = [
  {
    name: "Sodium",
    type: "Mods",
    icon: "⚡",
    loader: "Fabric / Quilt",
    version: "1.21.11",
    description: "A powerful rendering optimization mod for Minecraft.",
    link: "https://modrinth.com/mod/sodium"
  },
  {
    name: "Lithium",
    type: "Mods",
    icon: "🚀",
    loader: "Fabric / Quilt",
    version: "1.21.11",
    description: "Improve Minecraft game logic and server performance.",
    link: "https://modrinth.com/mod/lithium"
  },
  {
    name: "FerriteCore",
    type: "Mods",
    icon: "🧠",
    loader: "Fabric / Forge",
    version: "1.21.11",
    description: "Reduce Minecraft memory usage.",
    link: "https://modrinth.com/mod/ferrite-core"
  },
  {
    name: "Fabric API",
    type: "Mods",
    icon: "🧩",
    loader: "Fabric",
    version: "1.21.11",
    description: "Essential library for many Fabric mods.",
    link: "https://modrinth.com/mod/fabric-api"
  },
  {
    name: "PlaceholderAPI",
    type: "Plugins",
    icon: "🔌",
    loader: "Paper",
    version: "1.21.11",
    description: "Placeholder support for Minecraft server plugins.",
    link: "https://modrinth.com/plugin/placeholderapi"
  },
  {
    name: "BSL Shaders",
    type: "Shaders",
    icon: "✨",
    loader: "Shader Pack",
    version: "Java",
    description: "Beautiful lighting and visual effects.",
    link: "https://modrinth.com/shader/bsl-shaders"
  },
  {
    name: "Fresh Animations",
    type: "Resource Packs",
    icon: "🎨",
    loader: "Resource Pack",
    version: "Java",
    description: "Improved entity animations for Minecraft.",
    link: "https://modrinth.com/resourcepack/fresh-animations"
  },
  {
    name: "Fabulously Optimized",
    type: "Modpacks",
    icon: "📦",
    loader: "Fabric",
    version: "Java",
    description: "A performance-focused Minecraft modpack.",
    link: "https://modrinth.com/modpack/fabulously-optimized"
  }
];

const grid = document.getElementById("projectGrid");
const searchInput = document.getElementById("searchInput");
const emptyMessage = document.getElementById("emptyMessage");
const sortSelect = document.getElementById("sortSelect");
const modal = document.getElementById("modal");
const modalBody = document.getElementById("modalBody");

let activeCategory = "All";
let searchTerm = "";

function renderProjects() {
  let filtered = projects.filter(project => {
    const matchesCategory =
      activeCategory === "All" || project.type === activeCategory;

    const text = (
      project.name + " " +
      project.type + " " +
      project.loader + " " +
      project.description
    ).toLowerCase();

    return matchesCategory && text.includes(searchTerm);
  });

  if (sortSelect.value === "name") {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  }

  grid.innerHTML = "";

  emptyMessage.hidden = filtered.length !== 0;

  filtered.forEach(project => {
    const card = document.createElement("article");
    card.className = "project-card";
    card.tabIndex = 0;

    const icon = document.createElement("div");
    icon.className = "project-icon";
    icon.textContent = project.icon;

    const title = document.createElement("h3");
    title.textContent = project.name;

    const description = document.createElement("p");
    description.textContent = project.description;

    const meta = document.createElement("div");
    meta.className = "project-meta";

    const type = document.createElement("span");
    type.className = "project-type";
    type.textContent = project.type;

    const version = document.createElement("span");
    version.textContent = project.version;

    meta.append(type, version);
    card.append(icon, title, description, meta);

    card.addEventListener("click", () => showDetails(project));
    card.addEventListener("keydown", event => {
      if (event.key === "Enter") showDetails(project);
    });

    grid.appendChild(card);
  });
}

function showDetails(project) {
  modalBody.replaceChildren();

  const icon = document.createElement("div");
  icon.className = "project-icon";
  icon.textContent = project.icon;

  const title = document.createElement("h2");
  title.textContent = project.name;

  const description = document.createElement("p");
  description.textContent = project.description;

  const category = document.createElement("p");
  category.textContent = "Category: " + project.type;

  const loader = document.createElement("p");
  loader.textContent = "Platform: " + project.loader;

  const version = document.createElement("p");
  version.textContent = "Version: " + project.version;

  const link = document.createElement("a");
  link.href = project.link;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.className = "upload-btn";
  link.textContent = "View Original Project";

  modalBody.append(icon, title, description, category, loader, version, link);
  modal.hidden = false;
}

searchInput.addEventListener("input", () => {
  searchTerm = searchInput.value.toLowerCase().trim();
  renderProjects();
});

document.getElementById("searchBtn").addEventListener("click", () => {
  searchTerm = searchInput.value.toLowerCase().trim();
  renderProjects();
  document.getElementById("discover").scrollIntoView();
});

document.querySelectorAll(".category").forEach(button => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;

    document.querySelectorAll(".category").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");
    renderProjects();
  });
});

sortSelect.addEventListener("change", renderProjects);

document.getElementById("themeBtn").addEventListener("click", () => {
  document.body.classList.toggle("light");
  document.getElementById("themeBtn").textContent =
    document.body.classList.contains("light") ? "☾" : "☀";
});

document.getElementById("closeModal").addEventListener("click", () => {
  modal.hidden = true;
});

modal.addEventListener("click", event => {
  if (event.target === modal) modal.hidden = true;
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") modal.hidden = true;
});

renderProjects();
