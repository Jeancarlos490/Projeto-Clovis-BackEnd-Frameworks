
export async function carregarDenuncias() {

  try {
    const response = await fetch("http://ipconfig:3333/reports");
    const data = await response.json();
    console.log("DATA RECEBIDA DO SERVIDOR:", data);
    return data;
  } catch (e) {
    throw new Error("Erro ao carregar denúncias");
  }
}

export async function enviarDenuncia(title: string, description: string, location: string) {
  try {
    const response = await fetch("http://ipconfig:3333/reports", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description, location }),
    });

    const data = await response.json();
    console.log("DATA RECEBIDA DO SERVIDOR:", data);

    if (!response.ok) {
      throw new Error(data.error || "Erro ao enviar");
    }

    return data;
  } catch (e) {
    throw new Error("Erro ao conectar ao servidor");
  }
}
