
const contactForm = document.querySelector(".contact-form");

contactForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  const submitButton = contactForm.querySelector(".contact-submit");

  submitButton.disabled = true;
  submitButton.textContent = "SENDING...";

  const formData = new FormData(contactForm);
  const data = Object.fromEntries(formData.entries());

  try {
    const response = await fetch(contactForm.action, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(data)
    });

    const result = await response.json();

    if (response.ok && result.success) {
      alert("문의가 성공적으로 전송되었습니다!");
      contactForm.reset();
    } else {
      alert("전송에 실패했습니다. 잠시 후 다시 시도해 주세요.");
    }

  } catch (error) {
    alert("오류가 발생했습니다. 다시 시도해 주세요.");
  }

  submitButton.disabled = false;
  submitButton.textContent = "SEND MESSAGE ↗";
});
