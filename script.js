// === AI Trip Plan ===
async function getAITrip() {
  const destination = document.getElementById("destination").value;
  const budget = document.getElementById("budget").value;
  const duration = document.getElementById("duration").value;
  const prompt = document.getElementById("prompt").value;
  const output = document.getElementById("recommendations");

  if (!destination || !budget || !duration) {
    output.innerHTML = "⚠️ Please fill in all required fields.";
    return;
  }

  output.innerHTML = "⏳ Getting your AI travel plan...";

  try {
    const res = await fetch("http://localhost:5000/api/trip", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ destination, budget, duration, prompt }),
    });

    const data = await res.json();
    console.log(data)
    if (data.itinerary) {


        const rawHtml = marked.parse(data.itinerary);
        const cleanHtml = DOMPurify.sanitize(rawHtml);





      output.innerHTML = cleanHtml;
    } else {
      output.innerHTML = "⚠️ No AI plan found. Try again!";
    }
  } catch (err) {
    console.error(err);
    output.innerHTML = "❌ Error fetching AI response.";
  }
}

// === Booking Section ===
function bookTrip() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const people = document.getElementById("people").value;
  const transport = document.getElementById("transport").value;
  const hotel = document.getElementById("hotel").value;
  const result = document.getElementById("bookingResult");

  if (!name || !email || !people || !transport || !hotel) {
    result.innerHTML = "⚠️ Please fill all booking details.";
    return;
  }

  result.innerHTML = `
    ✅ <b>Booking Confirmed!</b><br>
    Thank you, <b>${name}</b>.<br>
    You booked a <b>${hotel}</b> stay with <b>${transport}</b> for <b>${people}</b> people.<br>
    Confirmation sent to: <b>${email}</b> 📩
  `;
}
function bookTrip() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const people = document.getElementById("people").value;
  const transport = document.getElementById("transport").value;
  const hotel = document.getElementById("hotel").value;

  if (!name || !email || !people || !transport || !hotel) {
    alert("⚠️ Please fill all booking details!");
    return;
  }

  const total = (parseInt(people) * 2500).toFixed(2);
  document.getElementById("bookingResult").innerHTML = `
    ✅ Booking confirmed for ${name}!<br>
    <b>${people}</b> people traveling by ${transport} staying in ${hotel} hotel.
    <br>Total Bill: $${total}<br>
    Proceed to payment below 👇
  `;

  // Fill Bill Section
  document.getElementById("billDestination").innerText = document.getElementById("destination").value || "Not Specified";
  document.getElementById("billHotel").innerText = hotel;
  document.getElementById("billTransport").innerText = transport;
  document.getElementById("billPeople").innerText = people;
  document.getElementById("billAmount").innerText = "$" + total;

  document.getElementById("paymentSection").style.display = "block";
}

function makePayment() {
  const name = document.getElementById("cardName").value;
  const num = document.getElementById("cardNumber").value;
  const exp = document.getElementById("expiry").value;
  const cvv = document.getElementById("cvv").value;

  if (!name || num.length !== 16 || exp.length !== 5 || cvv.length !== 3) {
    alert("⚠️ Invalid card details! Please check again.");
    return;
  }

  document.getElementById("paymentSuccess").style.display = "block";
  setTimeout(() => {
    alert("🎉 Thank you! Your payment is successful and your trip is booked!");
  }, 1000);
}
