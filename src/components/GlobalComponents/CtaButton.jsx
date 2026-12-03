const CtaButton = ({ cta_button_text, onClick }) => {
  return (
    <div>
      <button
        onClick={onClick}
        className="bg-[var(--color-surface-highlight-secondary)] px-5 py-1 text-white rounded-[6px] shadow cursor-pointer"
      >
        {cta_button_text}
      </button>
    </div>
  );
};

export default CtaButton;