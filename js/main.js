const cards = document.getElementById("projectCards");
const demoWindow = document.getElementById("demoWindow");
const viewerTags = document.getElementById("viewerTags");
const viewerTitle = document.getElementById("viewerTitle");
const viewerDescription = document.getElementById("viewerDescription");
const viewerNote = document.getElementById("viewerNote");
const viewerLinks = document.getElementById("viewerLinks");

function renderCards() {
  cards.innerHTML = projects
    .map((project, index) => {
      return `
        <article class="project-card ${index === 0 ? "active" : ""}" role="button" tabindex="0" data-index="${index}">
          <figure class="project-thumb">
            <img src="${project.thumbnail}" alt="${project.title} preview">
          </figure>
          <div class="project-card-content">
            <div>
              <h3>${project.title}</h3>
              <p>${project.description}</p>
            </div>
            <div class="tag-row">
              ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join("")}
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("click", () => {
      selectProject(Number(card.dataset.index));
    });

    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        selectProject(Number(card.dataset.index));
      }
    });
  });
}

function renderDemo(project) {
  if (project.demoType === "video") {
    demoWindow.innerHTML = `
      <video class="project-video" controls playsinline>
        <source src="${project.demoSrc}" type="video/mp4">
      </video>
    `;
    return;
  }

  if (project.demoType === "image") {
    demoWindow.innerHTML = `
      <img src="${project.demoSrc}" alt="${project.title} preview">
    `;
    return;
  }

  if (project.demoType === "iframe") {
    demoWindow.innerHTML = `
      <iframe src="${project.demoSrc}" title="${project.title}"></iframe>
    `;
    return;
  }

  demoWindow.innerHTML = `
    <div class="demo-placeholder">
      <div class="demo-icon"></div>
      <h3>${project.title}</h3>
      <p>${project.demoText || "Demo coming soon."}</p>
    </div>
  `;
}

function selectProject(index) {
  const project = projects[index];

  document.querySelectorAll(".project-card").forEach((card, cardIndex) => {
    card.classList.toggle("active", cardIndex === index);
  });

  viewerTags.innerHTML = project.tags
    .map(tag => `<span class="tag">${tag}</span>`)
    .join("");

  viewerTitle.textContent = project.title;
  viewerDescription.textContent = project.description;
  viewerNote.textContent = project.note || "";
  
  viewerLinks.innerHTML = project.links
    .map(link => {
      return `<a class="button" href="${link.url}" target="_blank" rel="noreferrer">${link.label}</a>`;
    })
    .join("");

  renderDemo(project);
}

renderCards();
selectProject(0);
