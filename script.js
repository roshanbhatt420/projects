// Edit this array with your real projects — name, image, tag, title, description, link.
const projects = [
   {
    name: "Attention is all you need Code",
    image: "images/transformer.avif",
    tag: "Transformer",
    title: "Attention is all you need Implementation",
    description: "Implementation of the Attention is all you need paper.",
    link: "https://github.com/roshanbhatt420/Transformer"
  },
  {
    name :"Adaptive Instance Normalization for Style Transfer",
    image: "images/adin.png",
    tag: "Style Transfer, Neural Networks",
    title: "Adaptive Instance Normalization for Style Transfer",
    description: "Implementation of Adaptive Instance Normalization for style transfer with real-time performance.",
    link: "https://github.com/roshanbhatt420/Stylo"
  },
   {
    name: "Semantic Screenshot Organizer",
    image: "images/irs.png",
    tag: "Vector Database, Multi-Modal Retrieval ",
    title: "Semantic Screenshot Organizer",
    description: "A semantic search engine for organizing and retrieving screenshots based on their content.",
    link: "https://github.com/roshanbhatt420/IRS"
  },
  {
    name: "Nepali Sentiment Analysis",
    image: "images/nlp.png",
    tag: "NLP(Reseach Oriented), Low-Resource, Contrastive Learning",
    title: "Contrastive-Centroid Sentence classification",
    description: "Centroid classification for low-resource Romanized Nepali sentiment analysis.",
    link: "https://github.com/roshanbhatt420/contrastive-romanized-nepali-sa"
  }
];

const grid = document.getElementById("grid");

projects.forEach((p, i) => {
  const a = document.createElement("a");
  a.className = "card";
  a.href = p.link;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.style.transitionDelay = (i * 0.03) + "s";
  a.innerHTML = `
    <div class="thumb-wrap">
      <img class="thumb" src="${p.image}" alt="${p.title}" loading="lazy">
    </div>
    <div class="card-body">
      <span class="tag">${p.tag}</span>
      <div class="card-top">
        <div class="card-title">${p.title}</div>
        <div class="arrow">↗</div>
      </div>
      <div class="card-desc">${p.description}</div>
    </div>
  `;
  grid.appendChild(a);
});

// Reveal cards on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in-view");
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".card").forEach(c => io.observe(c));

// Show the floating dock after a short delay
setTimeout(() => {
  document.getElementById("dock").classList.add("show");
}, 400);