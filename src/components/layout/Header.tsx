import { ThemeToggle } from "@/components/ThemeToggle";

const Header = () => {
  return (
    <header className="flex h-12 w-full flex-row items-center justify-center border-b">
      <div className="flex w-full max-w-6xl flex-row items-center justify-between">
        <div className="flex items-center">
          <h1>Logo</h1>
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
};

export default Header;
