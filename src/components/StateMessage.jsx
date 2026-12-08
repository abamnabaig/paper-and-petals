// One pattern for every empty, error and not-found screen:
// say what happened, then give the next step.
function StateMessage({ title, children, action, isError = false }) {
  return (
    <div className="state" role={isError ? 'alert' : undefined}>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
      {action}
    </div>
  )
}

export default StateMessage
