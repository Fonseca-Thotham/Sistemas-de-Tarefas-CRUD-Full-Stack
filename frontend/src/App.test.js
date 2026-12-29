import { render, screen } from '@testing-library/react';
import axios from 'axios';
import App from './App';

// Evita chamadas reais à API durante o teste:
// o App busca as tarefas com axios.get ao montar.
jest.mock('axios');

test('renderiza o título e os controles do sistema de tarefas', async () => {
  axios.get.mockResolvedValue({ data: [] });

  render(<App />);

  expect(screen.getByText(/lista de tarefas/i)).toBeInTheDocument();
  expect(screen.getByPlaceholderText(/digite uma tarefa/i)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /adicionar/i })).toBeInTheDocument();
  expect(await screen.findByText(/nenhuma tarefa cadastrada/i)).toBeInTheDocument();
});
