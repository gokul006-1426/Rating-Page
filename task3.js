let feedbacks = [];
let selectedRating = 0;

const stars = document.querySelectorAll(".stars span");
const form = document.getElementById("feedbackForm");
const list = document.getElementById("feedbackList");
const avg = document.getElementById("average");
const themeBtn = document.getElementById("themeBtn");

stars.forEach((star, index) => {
  star.onclick = () => {
    selectedRating = index + 1;
    stars.forEach(s => s.classList.remove("active"));
    for(let i=0;i<selectedRating;i++){
      stars[i].classList.add("active");
    }
  };
});

themeBtn.onclick = () => {
  document.body.classList.toggle("dark");
};

form.onsubmit = e => {
  e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let comments = document.getElementById("comments").value.trim();

  if(!name || !email || selectedRating === 0 || comments.length < 10){
    alert("All fields correct-aa fill pannunga");
    return;
  }

  feedbacks.push({
    name,
    rating: selectedRating,
    comments
  });

  showFeedback();
  form.reset();
  selectedRating = 0;
  stars.forEach(s => s.classList.remove("active"));
};

function showFeedback(){
  list.innerHTML = "";
  let total = 0;

  feedbacks.forEach(f => {
    total += f.rating;
    list.innerHTML += `
      <p><b>${f.name}</b> (${f.rating}⭐)<br>${f.comments}</p>
    `;
  });

  avg.innerText = "Average Rating: " + (total / feedbacks.length).toFixed(1);
}

