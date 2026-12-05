import './style.css';

export const metadata = {
  title: 'Next.js na prática | Dev Aula',
  description: 'Aprenda Next.js do básico ao avançado e construa um gerenciador de tarefas.',
};

export default function Layout({ children }) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
