import { Link } from 'react-router-dom'
import StateMessage from '../components/StateMessage'

function NotFound() {
  return (
    <div className="container page">
      <StateMessage
        title="We can’t find that page"
        action={
          <Link to="/" className="btn btn-primary">
            Back to home
          </Link>
        }
      >
        The link may be old, or the address may have a typo.
      </StateMessage>
    </div>
  )
}

export default NotFound
