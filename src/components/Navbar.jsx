import { useTheme } from "../hooks/useTheme";

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <nav className="hidden md:flex gap-8 text-sm font-medium">
        <a className="hover:text-blue-600 dark:hover:text-blue-400">Home</a>
        <a className="hover:text-blue-600 dark:hover:text-blue-400">Features</a>
        <a className="hover:text-blue-600 dark:hover:text-blue-400">Pricing</a>
        <a className="hover:text-blue-600 dark:hover:text-blue-400">Contact</a>
      </nav>

      <button
        onClick={toggleTheme}
        className="px-4 py-2 rounded-xl bg-black text-white dark:bg-white dark:text-black"
      >
        {theme === "light" ? "🌙 Dark" : "☀️ Light"}
      </button>
    </>
  );
};

export default Navbar;
