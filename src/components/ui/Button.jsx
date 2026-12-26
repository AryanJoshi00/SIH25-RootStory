import { buttonClass } from "./buttonClass";

const Button = ({ variant, className, ...props }) => (
  <button className={buttonClass(variant, className)} {...props} />
);

export default Button;
