const reasonsList = [
  "You make me smile every day.",
  "Your hugs feel like home.",
  "You always support me.",
  "You believe in my dreams.",
  "You remember the little things.",
  "You make me laugh even on sad days.",
  "You're so kind to others.",
  "You’re my favorite person.",
  "I love how you say my name.",
  "You understand me without words.",
  "You're honest and real.",
  "You care deeply about everything.",
  "You make life feel magical.",
  "Your voice soothes me.",
  "You never give up on us.",
  "You’re my safe space.",
  "You're always curious.",
  "You're super smart.",
  "You never let me feel alone.",
  "You love me for who I am.",
  "You’re goofy and fun.",
  "I just… love you endlessly."
];

let index = 0;

function openEnvelope() {
  const envelope = document.querySelector('.envelope');
  envelope.classList.add('opened');
  setTimeout(showReason, 1500);
}

function showReason() {
  if (index >= reasonsList.length) return;

  const reasonsDiv = document.getElementById('reasons');
  const reason = document.createElement('p');
  reason.textContent = `${index + 1}. ${reasonsList[index]}`;
  reasonsDiv.appendChild(reason);
  index++;

  setTimeout(showReason, 4000);
}