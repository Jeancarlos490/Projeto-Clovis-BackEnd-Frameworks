let reports = []; // Aqui ficam todas as denúncias

export const ReportController = {
  create(request, response) {
    const { title, description, location } = request.body;

    if (!title || !description || !location) {
      return response.status(400).json({
        error: "Todos os campos são obrigatórios: title, description, location"
      });
    }

    const newReport = {
      id: reports.length + 1,
      title,
      description,
      location,
      date: new Date().toISOString()
    };

    reports.push(newReport);

    return response.status(201).json({
      message: "Denúncia registrada com sucesso!",
      report: newReport
    });
  },

  list(request, response) {
    return response.json(reports);
  }
};
