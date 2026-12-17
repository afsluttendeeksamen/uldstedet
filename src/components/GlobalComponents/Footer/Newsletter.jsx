const Newsletter = () => {
  return (
    <section className="text-center md:text-left mb-5 space-y-1 ">
      <h3>Nyhedsbrev</h3>
      <p>Tilmeld dig vores nyhedsbrev</p>
      <form >
        <input type="text" placeholder="Indtast din e-mail" className="cursor-pointer px-3 bg-white h-[30px] rounded-l-[6px] border-2 border-[var(--color-surface-highlight-secondary)]" />
        <button type="submit" className="text-white cursor-pointer bg-[var(--color-surface-highlight-secondary)] rounded-r-[6px] px-4 h-[30px]">
          Tilmeld
        </button>
      </form>
    </section>
  );
};

export default Newsletter;
