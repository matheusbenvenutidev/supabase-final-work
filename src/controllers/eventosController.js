import * as eventosLogic from "../logic/eventosLogic.js";

export async function listarEventos(request, response) {
  try {
    const eventos = await eventosLogic.listarEventos();
    response.json(eventos);
  } catch (error) {
    console.error("Erro ao listar eventos:", error);
    response.status(500).json({ error: "Erro interno do servidor" });
  }
}

export async function obterEventoPorId(request, response) {
  const id = request.params.id;
  try {
    const evento = await eventosLogic.obterEventoPorId(id);
    if (!evento) {
      return response.status(404).json({ error: "Evento não encontrado" });
    }
    response.json(evento);
  } catch (error) {
    console.error("Erro ao obter evento:", error);
    response.status(500).json({ error: "Erro interno do servidor" });
  }
}

export async function criarEvento(request, response) {
  const novoEvento = request.body;
  try {
    const evento = await eventosLogic.criarEvento(novoEvento);
    response.status(201).json(evento);
  } catch (error) {
    console.error("Erro ao criar evento:", error);
    response.status(500).json({ error: "Erro interno do servidor" });
  }
}

export async function atualizarEvento(request, response) {
  const id = request.params.id;
  const eventoAtualizado = request.body;
  try {
    const evento = await eventosLogic.atualizarEvento(id, eventoAtualizado);
    response.json(evento);
  } catch (error) {
    console.error("Erro ao atualizar evento:", error);
    response.status(500).json({ error: "Erro interno do servidor" });
  }
}

export async function excluirEvento(request, response) {
  const id = request.params.id;
  try {
    await eventosLogic.excluirEvento(id);
    response.status(204).send();
  } catch (error) {
    console.error("Erro ao excluir evento:", error);
    response.status(500).json({ error: "Erro interno do servidor" });
  }
}