function scrollToBook() {
  document.getElementById("book").scrollIntoView({ behavior: "smooth" });
}

function book() {
  let name = document.getElementById("name").value;
  let phone = document.getElementById("phone").value;
  let date = document.getElementById("date").value;

  if (!name || !phone || !date) {
    alert("Please fill all details");
    return;
  }

  let data = JSON.parse(localStorage.getItem("studioBookings")) || [];
  data.push({ name, phone, date });
  localStorage.setItem("studioBookings", JSON.stringify(data));

  document.getElementById("msg").innerText = "Booking confirmed! We will contact you.";

  document.getElementById("name").value = "";
  document.getElementById("phone").value = "";
  document.getElementById("date").value = "";
}
