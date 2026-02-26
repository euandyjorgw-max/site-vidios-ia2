async function gerarVideo() {
  const prompt = document.getElementById("prompt").value;

  const resposta = await fetch("https://fal.run/pika/video", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer d5f2de6d-e97f-467f-9dcc-867ea1fa5986:c9f3062230faf2f4382762c0de28ddc7"
    },
    body: JSON.stringify({ prompt })
  });

  const dados = await resposta.json();

  document.getElementById("resultado").innerHTML = `
    <video controls src="${dados.videoUrl}" width="400"></video>
  `;
}