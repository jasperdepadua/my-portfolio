import { Button } from "./components/ui/Button";

const App = () => {
  return (
    <main className="min-h-screen p-8">
      <h1 className="text-4xl mb-4">Vite + Tailwind v4 + SCSS</h1>
      <p className="text-secondary max-w-xl">
        This setup uses global CSS design tokens, fluid typography, and
        SCSS-powered responsiveness without touching Tailwind config.
      </p>

      <a href="#" className="inline-block mt-4">
        Accent link
      </a>
      <div className="border border-primary rounded-full p-4">container</div>
      <Button variant={"outlined"} size={"default"}>
        Click me
      </Button>
    </main>
  );
};

export default App;
