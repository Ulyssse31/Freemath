import Roadmap from "@/components/Roadmap";

export default function Home() {
  return (
    <div className="p-8 max-w-7xl mx-auto w-full">
      <header className="mb-8">
        <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
          Freemath Roadmap
        </h1>
        <p className="text-muted-foreground">
          Explore the non-linear path to mathematical mastery.
        </p>
      </header>

      <Roadmap />
    </div>
  );
}
