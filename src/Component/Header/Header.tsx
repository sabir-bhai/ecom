import Navbar from "./Navbar";
// import Search from "./Search";

interface HeaderProps {
  onSearch: (query: string) => void;
}
function Header({ onSearch }: HeaderProps) {
  return (
    <header>
      <Navbar onSearch={onSearch} />
      {/* <Search onSearch={onSearch} /> */}
    </header>
  );
}
export default Header;
