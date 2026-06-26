const Loader = () => {
  return (
    <div
      className="
      fixed inset-0
      z-[99999]
      bg-[var(--bg-color)]
      flex flex-col
      items-center
      justify-center
      "
    >
      <h1 className="text-5xl font-bold">
        Divya
        <span className="text-[var(--main-color)]">.</span>
      </h1>

      <p className="mt-3 text-gray-400">
        Frontend Developer
      </p>

      <div
        className="
        mt-8
        w-32
        h-1
        bg-white/10
        rounded-full
        overflow-hidden
        "
      >
        <div
          className="
          h-full
          bg-[var(--main-color)]
          animate-pulse
          "
        />
      </div>
    </div>
  );
};

export default Loader;