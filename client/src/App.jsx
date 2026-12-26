import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import { pendingSections } from './content.js';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        {pendingSections.map(({ id, title }) => (
          <section key={id} id={id} className="pending">
            <h2>{title}</h2>
            <p>This section is not built yet.</p>
          </section>
        ))}
      </main>
    </>
  );
}
