function SearchBar({ search, setSearch }) {
  return (
    <div className="flex justify-center my-8">
      <input
        type="text"
        placeholder="Search pets..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-[400px] border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
      />
    </div>
  );
}

export default SearchBar;