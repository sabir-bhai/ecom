interface SearchProps {
  onSearch: (query: string) => void;
}

function Search({ onSearch }: SearchProps) {
  function Search(e: React.ChangeEvent<HTMLInputElement>) {
    onSearch(e.target.value);
  }
  return (
    <>
      <div className="flex items-center gap-4 ml-2">
        <input
          type="text"
          placeholder="Search Products..."
          className="w-80 p-1 outline-none ml-[5px] text-black-500 text-base placeholder:font-normal"
          onChange={Search}
        />
      </div>
    </>
  );
}

export default Search;
