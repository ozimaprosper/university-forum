let questions = [];

function submitQuestion() {
  const title = document.getElementById("question-title").value;
  const body = document.getElementById("question-body").value;
  const tags = document.getElementById("question-tags").value;

  const newQuestion = {
    id: Date.now(),
    title,
    body,
    tags: tags.split(" "),
    date: new Date(),
    likes: 0,
    comments: []
  };

  questions.push(newQuestion);
  renderQuestions();
}

function renderQuestions() {
  const container = document.getElementById("questions-list");
  container.innerHTML = "";

  questions.forEach(q => {
    const div = document.createElement("div");
    div.className = "question";
    div.innerHTML = `
      <h3>${q.title}</h3>
      <p>${q.body}</p>
      <p><strong>Tags:</strong> ${q.tags.join(", ")}</p>
      <p><strong>Likes:</strong> ${q.likes}</p>
      <button onclick="likeQuestion(${q.id})">👍 Like</button>
      <div>
        <input type="text" placeholder="Add a comment" onkeypress="addComment(event, ${q.id})" />
        ${q.comments.map(c => `<div class="comment">${c}</div>`).join("")}
      </div>
    `;
    container.appendChild(div);
  });
}

function likeQuestion(id) {
  const q = questions.find(q => q.id === id);
  q.likes++;
  renderQuestions();
}

function addComment(event, id) {
  if (event.key === "Enter") {
    const q = questions.find(q => q.id === id);
    q.comments.push(event.target.value);
    event.target.value = "";
    renderQuestions();
  }
}

function sortQuestions(type) {
  if (type === "date") {
    questions.sort((a, b) => b.date - a.date);
  } else if (type === "likes") {
    questions.sort((a, b) => b.likes - a.likes);
  }
  renderQuestions();
}