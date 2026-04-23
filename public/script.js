const steps = [
  "Order Placed",
  "Preparing",
  "Out for Delivery",
  "Delivered"
];

let currentStatusIndex = 0;

const timeline = document.getElementById("timeline");
const statusText = document.getElementById("statusText");

// render steps
function renderSteps(activeIndex) {
  timeline.innerHTML = "";

  steps.forEach((step, index) => {
    const div = document.createElement("div");
    div.className = "step " + (index <= activeIndex ? "active" : "");

    div.innerHTML = `
      <div class="circle"></div>
      <div class="label">${step}</div>
    `;

    timeline.appendChild(div);
  });

  statusText.innerText = steps[activeIndex];
}

// 🔁 LONG POLLING
async function pollStatus() {
  try {
    console.log("polling");
    const res = await fetch("/order-status"); // you implement backend
    const data = await res.json();
    console.log(data);

    if (data.statusIndex === currentStatusIndex + 1) {
      currentStatusIndex = data.statusIndex;
      renderSteps(currentStatusIndex);
    }

    pollStatus();

  } catch (err) {
    console.log("Polling error:", err);
  }
}

// initial render
renderSteps(currentStatusIndex);
pollStatus();