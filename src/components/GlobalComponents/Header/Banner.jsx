const Banner = ({ left_text, middel_text, right_text }) => {
  return (
    <div className="bg-[var(--color-card-bg)] grid grid-cols-1 md:grid-cols-3 mx-auto text-center p-1">
      <p className="hidden md:block">{left_text}</p>
      <p>{middel_text}</p>
      <p className="hidden md:block">{right_text}</p>
    </div>
  );
};

export default Banner;
