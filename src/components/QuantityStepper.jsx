function QuantityStepper({ value, label, onDecrease, onIncrease }) {
  return (
    <div className="stepper" role="group" aria-label={`Quantity of ${label}`}>
      <button
        type="button"
        onClick={onDecrease}
        disabled={value <= 1}
        aria-label={`Decrease quantity of ${label}`}
      >
        −
      </button>

      <span className="stepper-value" aria-live="polite">
        {value}
      </span>

      <button
        type="button"
        onClick={onIncrease}
        aria-label={`Increase quantity of ${label}`}
      >
        +
      </button>
    </div>
  )
}

export default QuantityStepper
