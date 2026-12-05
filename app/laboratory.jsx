import { useState } from 'react';
import { useSavedState } from './storage';

const initialTasks = [
  { id: 'intro', title: 'Ler a primeira aula', done: true },
  { id: 'route', title: 'Criar minha primeira rota', done: false },
  { id: 'deploy', title: 'Publicar no GitHub Pages', done: false },
];

export default function Laboratory() {
  const [tasks, setTasks] = useSavedState('dev-aula-tasks-v1', initialTasks);
  const [title, setTitle] = useState('');
  const [filter, setFilter] = useState('Todas');
  const completed = tasks.filter(task => task.done).length;
  const visibleTasks = tasks.filter(task => filter === 'Todas' || task.done === (filter === 'Concluídas'));

  function addTask(event) {
    event.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;
    const task = { id: crypto.randomUUID(), title: trimmedTitle, done: false };
    setTasks(current => [...current, task]);
    setTitle('');
    setFilter('Todas');
  }

  return <section className="panel" id="laboratorio">
    <p className="eyebrow">PROJETO PRÁTICO</p>
    <h2>Gerenciador de tarefas</h2>
    <p>Adicione uma tarefa, filtre a lista e recarregue a página. O estado fica salvo neste navegador.</p>
    <form className="add-form" onSubmit={addTask}>
      <label className="sr-only" htmlFor="task">Nova tarefa</label>
      <input id="task" value={title} onChange={event => setTitle(event.target.value)} maxLength={100} placeholder="Escreva uma tarefa…" required />
      <button className="primary" type="submit">Adicionar</button>
    </form>
    <div className="filters" aria-label="Filtrar tarefas">
      {['Todas', 'Pendentes', 'Concluídas'].map(option => <button type="button" key={option} aria-pressed={filter === option} onClick={() => setFilter(option)}>{option}</button>)}
    </div>
    <ul className="tasks">
      {visibleTasks.map(task => <li key={task.id}>
        <label className={task.done ? 'checked' : ''}><input type="checkbox" checked={task.done} onChange={() => setTasks(current => current.map(item => item.id === task.id ? { ...item, done: !item.done } : item))} /><span>{task.title}</span></label>
        <button type="button" aria-label={`Excluir ${task.title}`} onClick={() => setTasks(current => current.filter(item => item.id !== task.id))}>×</button>
      </li>)}
    </ul>
    {visibleTasks.length === 0 && <p>Nenhuma tarefa neste filtro.</p>}
    <p role="status" className="task-status">{completed} de {tasks.length} tarefas concluídas</p>
    <details><summary>Como o projeto funciona</summary>
      <ol>
        <li>O formulário valida o texto e adiciona um objeto com <code>id</code>, <code>title</code> e <code>done</code>.</li>
        <li>O React atualiza a lista. O filtro calcula quais tarefas mostrar a partir do mesmo estado.</li>
        <li>Um efeito salva a lista em <code>localStorage</code>. Outro restaura os dados quando o componente abre.</li>
      </ol>
      <p>Desafio: adicione um botão para remover todas as concluídas. Use <code>setTasks(atuais =&gt; atuais.filter(tarefa =&gt; !tarefa.done))</code>.</p>
    </details>
  </section>;
}

