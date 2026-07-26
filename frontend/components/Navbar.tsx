import Button from "./Button";

export default function Navbar() {
  return (
    <nav className="mx-auto flex max-w-7xl items-center justify-between px-8 py-6">
      <h1 className="text-3xl font-bold">
        Nova<span className="text-cyan-400">AI</span>
      </h1>

      <div className="hidden gap-8 md:flex text-gray-300">
        <a href="#" className="hover:text-white">Features</a>
        <a href="#" className="hover:text-white">Pricing</a>
        <a href="#" className="hover:text-white">Docs</a>
      </div>

      <Button text="Get Started" />
    </nav>
  );
}