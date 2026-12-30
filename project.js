
const API = "https://api.modrinth.com/v2";

const params = new URLSearchParams(location.search);
const projectId = params.get("id");

const loading = document.getElementById("loading");
const details = document.getElementById("projectDetails");
const errorBox = document.getElementById("error");

function addTags(element, items) {
  element.replaceChildren();

  (items || []).forEach(item => {
    const tag = document.createElement("span");
    tag.textContent = item;
    element.appendChild(tag);
  });
}

function formatNumber(number) {
  return new Intl.NumberFormat("en", {
    notation: "compact"
  }).format(number || 0);
}

async function loadProject() {
  if (!projectId || !/^[a-zA-Z0-9_-]+$/.test(projectId)) {
    throw new Error("Invalid project ID");
  }

  const [projectResponse, versionsResponse] = await Promise.all([
    fetch(`${API}/project/${encodeURIComponent(projectId)}`),
    fetch(`${API}/project/${encodeURIComponent(projectId)}/version`)
  ]);

  if (!projectResponse.ok || !versionsResponse.ok) {
    throw new Error("Project could not be loaded");
  }

  const project = await projectResponse.json();
  const versions = await versionsResponse.json();

  document.title = project.title + " - FlameMods";

  document.getElementById("projectTitle").textContent = project.title;
  document.getElementById("projectAuthor").textContent =
    "Created by " + project.team;

  document.getElementById("projectType").textContent =
    project.project_type;

  document.getElementById("downloads").textContent =
    formatNumber(project.downloads);

  document.getElementById("followers").textContent =
    formatNumber(project.followers);

  document.getElementById("versionsCount").textContent =
    versions.length;

  document.getElementById("description").textContent =
    project.body || project.description || "No description available.";

  document.getElementById("projectLicense").textContent =
    "License: " + (project.license?.name || "Not specified");

  const icon = document.getElementById("projectIcon");

  if (project.icon_url) {
    icon.src = project.icon_url;
    icon.alt = project.title;
  } else {
    icon.hidden = true;
  }

  document.getElementById("sourceLink").href =
    "https://modrinth.com/" +
    project.project_type + "/" +
    encodeURIComponent(project.slug || project.id);

  const loaders = [...new Set(
    versions.flatMap(version => version.loaders || [])
  )];

  const gameVersions = [...new Set(
    versions.flatMap(version => version.game_versions || [])
  )];

  addTags(document.getElementById("loaders"), loaders);
  addTags(document.getElementById("gameVersions"), gameVersions);

  const list = document.getElementById("versionList");
  list.replaceChildren();

  versions.slice(0, 20).forEach(version => {
    const card = document.createElement("div");
    card.className = "version-card";

    const title = document.createElement("h3");
    title.textContent = version.name;

    const number = document.createElement("p");
    number.textContent = "Version: " + version.version_number;

    const game = document.createElement("p");
    game.textContent =
      "Minecraft: " + (version.game_versions || []).join(", ");

    const loader = document.createElement("p");
    loader.textContent =
      "Loaders: " + (version.loaders || []).join(", ");

    card.append(title, number, game, loader);

    const file = (version.files || []).find(item => item.primary)
      || (version.files || [])[0];

    if (file && file.url) {
      const link = document.createElement("a");
      link.href = file.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.className = "download-link";
      link.textContent = "Download " + file.filename;
      card.appendChild(link);
    }

    list.appendChild(card);
  });

  loading.hidden = true;
  details.hidden = false;
}

loadProject().catch(error => {
  console.error(error);
  loading.hidden = true;
  errorBox.hidden = false;
});
