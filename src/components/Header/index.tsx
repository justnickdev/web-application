export const Header = () => {
  return (
    <header
      className="
      bg-[#c3e8ff]
      border-[0_0_6px_0]
      border-[#8db8d3]
    "
    >
      <div
        className="
        flex justify-between
        max-w-7xl
        mx-auto
        px-10
        py-4
      "
      >
        <span>ROCK</span>
        <button
          className="
          p-[10px_20px]
          bg-[#FF9F43]
          rounded-lg
          shadow-[0_5px_0_#C46A12]
          border-2 border-[#C46A12]
          font-bold
          hover:border-[#C46A12]
          hover:bg-[#FFB366]
          hover:-translate-y-0.5 hover:shadow-[0_7px_0_#C46A12]
          active:translate-y-[5px] active:shadow-[0_0_0_#C46A12]
          transition duration-200 ease-out
      "
        >
          Настройки
        </button>
      </div>
    </header>
  );
};
