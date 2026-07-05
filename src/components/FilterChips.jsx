export default function FilterChips({ options, selected, onToggle, onClear }) {
  return (
    <div className="chips-section">
      <div className="chips-header">
        <span className="chips-title">Choose what you want to follow</span>
        {selected.length > 0 && (
          <button className="chips-clear" onClick={onClear}>
            Show all
          </button>
        )}
      </div>
      <div className="chips">
        {options.map((opt) => (
          <button
            key={opt.id}
            className={`chip ${selected.includes(opt.id) ? 'chip-active' : ''}`}
            onClick={() => onToggle(opt.id)}
          >
            <span className="chip-emoji">{opt.emoji}</span>
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  )
}
