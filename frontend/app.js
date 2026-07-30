const form = document.getElementById("permission-form");
const studentIdInput = document.getElementById("student-id");
const resultBox = document.getElementById("result");

function renderLoading() {
  resultBox.classList.remove("hidden");
  resultBox.innerHTML = "<p>Loading...</p>";
}

function renderError(message) {
  resultBox.classList.remove("hidden");
  resultBox.innerHTML = `<p><span class=\"badge badge-invalid\">invalid</span> ${message}</p>`;
}

function renderResult(data) {
  const badgeClass = `badge-${data.status}`;
  const reason = data.reason ? `<p>Reason: ${data.reason}</p>` : "";

  resultBox.classList.remove("hidden");
  resultBox.innerHTML = `
    <p><strong>Student ID:</strong> ${data.student_id}</p>
    <p><span class="badge ${badgeClass}">${data.status}</span></p>
    <p><strong>Can Access:</strong> ${data.can_access}</p>
    ${reason}
  `;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const studentId = studentIdInput.value.trim();
  if (!studentId) {
    renderError("Please enter student ID");
    return;
  }

  renderLoading();

  try {
    const response = await fetch(`/students/${studentId}/permission`);
    const data = await response.json();

    if (!response.ok) {
      renderError(data.message || "Request failed");
      return;
    }

    renderResult(data);
  } catch (_error) {
    renderError("Cannot reach API service");
  }
});
