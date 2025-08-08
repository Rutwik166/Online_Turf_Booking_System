// script.js

import { db } from "./firebase-config.js";
import {
  collection,
  query,
  where,
  getDocs,
  addDoc,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const form = document.getElementById("bookingForm");


form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;

  if (!name || !phone || !date || !time) {
    alert("Please fill all fields.");
    return;
  }

  // ✅ Combine date and time for full datetime comparison
  const now = new Date();
  const bookingDateTime = new Date(`${date} ${time.split(" - ")[0]}`);

  if (bookingDateTime < now.setHours(0, 0, 0, 0)) {
    alert("You cannot book a past date.");
    return;
  }

  try {
    // ✅ Check for duplicate bookings
    const bookingsRef = collection(db, "bookings");
    const q = query(
      bookingsRef,
      where("date", "==", date),
      where("time", "==", time)
    );
    const snapshot = await getDocs(q);

    if (!snapshot.empty) {
      alert("This time slot is already booked. Please choose another.");
      return;
    }

    // ✅ Save booking
    await addDoc(bookingsRef, {
      name,
      phone,
      date,
      time,
      timestamp: new Date().toISOString(),
    });

    // ✅ Redirect to confirmation
    sessionStorage.setItem("bookingName", name);
    sessionStorage.setItem("bookingDate", date);
    sessionStorage.setItem("bookingTime", time);

    window.location.href = "confirm.html";

  } catch (error) {
    console.error("Booking failed:", error);
    alert("Something went wrong. Please try again.");
  }
});
