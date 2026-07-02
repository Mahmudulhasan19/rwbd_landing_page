// ============================================================
// Otto Ninja — Order form handler
//
// STEP YOU MUST DO: paste your Google Apps Script Web App URL below.
// You get this URL after deploying the Apps Script (see README.md,
// section "Step 10 — Google Sheets integration").
// ============================================================
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbx7xpiktwUuTyJC7icAHK9xbcecoMUKV9PdODCwzXbKPNDdywKuXaUyCBwluslHZ4Yu/exec";

const orderForm = document.getElementById("orderForm");
const submitBtn = document.getElementById("submitBtn");
const formStatus = document.getElementById("formStatus");

function showStatus(message, isError) {
  formStatus.textContent = message;
  formStatus.classList.remove("hidden");
  formStatus.classList.toggle("text-red-600", !!isError);
  formStatus.classList.toggle("text-otto-mint", !isError);
}

orderForm.addEventListener("submit", async function (e) {
  e.preventDefault();

  if (GOOGLE_SCRIPT_URL.startsWith("PASTE_")) {
    showStatus(
      "Order form isn't connected to Google Sheets yet — see README.md, Step 10.",
      true
    );
    return;
  }

  const formData = new FormData(orderForm);
  const order = Object.fromEntries(formData.entries());
  order.orderId = "OTTO-" + Date.now();
  order.date = new Date().toISOString();
  order.status = "Pending";

  submitBtn.disabled = true;
  submitBtn.textContent = "Placing order...";

  try {
    await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors", // Apps Script web apps don't return CORS headers to fetch
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(order),
    });

    // Meta Pixel: tell Facebook this was a conversion
    if (typeof fbq === "function") {
      fbq("track", "Lead");
      fbq("track", "Purchase", {
        value: 2350 * (Number(order.quantity) || 1),
        currency: "BDT",
      });
    }

    orderForm.reset();
    showStatus(
      "✅ Order placed! We'll call you at " + order.phone + " to confirm.",
      false
    );
  } catch (err) {
    console.error(err);
    showStatus(
      "Something went wrong sending your order. Please try again or call us directly.",
      true
    );
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Place Order";
  }
});

// Meta Pixel: fire a ViewContent event once the order section becomes visible
if (typeof fbq === "function") {
  const orderSection = document.getElementById("order");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          fbq("track", "ViewContent");
          observer.disconnect();
        }
      });
    },
    { threshold: 0.3 }
  );
  if (orderSection) observer.observe(orderSection);
}
