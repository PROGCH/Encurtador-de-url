async function encurtar() {
  const url = document.getElementById("urlInput").value;

  const res = await fetch("http://localhost:3000/shorten", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url })
  });

  const data = await res.json();
  document.getElementById("resultado").innerHTML = 
    `URL curta: <a href="${data.shortUrl}" target="_blank">${data.shortUrl}</a>`;
}
