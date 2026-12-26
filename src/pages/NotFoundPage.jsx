import { Link } from "react-router-dom";
import { buttonClass } from "../components/ui/buttonClass";
import Message from "../components/Message";

const NotFoundPage = () => (
  <Message
    title="Page not found"
    text="There is nothing at this address. The link may be old or mistyped."
  >
    <Link to="/" className={buttonClass()}>Go home</Link>
    <Link to="/scan" className={buttonClass("outline")}>Scan a code</Link>
  </Message>
);

export default NotFoundPage;
