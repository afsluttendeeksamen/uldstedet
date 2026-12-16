const CtaButton = ({ cta_button_text, onClick, disabled, type = "button" }) => {
  return (
    <div>
      <button
        type={type}
        onClick={onClick}
        disabled={disabled}
        className="bg-[var(--color-surface-highlight-secondary)] hover:brightness-90 transition-all px-5 py-1 text-white rounded-[6px] shadow cursor-pointer"
      >
        {cta_button_text}
      </button>
    </div>
  );
};

export default CtaButton;
