import * as eventosRepository from "../repositories/eventosRepository.js";

export async function listarEventos() {
  try {
    const eventos = await eventosRepository.listarEventos();
    return eventos;
  } catch (error) {
    console.error("Erro ao listar eventos:", error);
    throw new Error("Erro interno do servidor");
  }
}

export async function obterEventoPorId(id) {
  try {
    const evento = await eventosRepository.obterEventoPorId(id);
    return evento;
  } catch (error) {
    console.error("Erro ao obter evento:", error);
    throw new Error("Erro interno do servidor");
  }
}

export async function criarEvento(novoEvento) {
  try {
    const evento = await eventosRepository.criarEvento(novoEvento);
    return evento;
  } catch (error) {
    console.error("Erro ao criar evento:", error);
    throw new Error("Erro interno do servidor");
  }
}

export async function atualizarEvento(id, eventoAtualizado) {
  try {
    const evento = await eventosRepository.atualizarEvento(id, eventoAtualizado);
    return evento;
  } catch (error) {
    console.error("Erro ao atualizar evento:", error);
    throw new Error("Erro interno do servidor");
  }
}
