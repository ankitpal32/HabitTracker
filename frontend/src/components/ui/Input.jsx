import { useId, useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";

function Input({
  label,
  type = "text",
  error = "",
  hint = "",
  className = "",
  id: providedId,
  ...rest
}) {
  const generatedId = useId();
  const id = providedId || generatedId;
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";
  const resolvedType = isPassword ? (showPassword ? "text" : "password") : type;

  return (
    <div className={`ui-field ${className}`.trim()}>
      {label && (
        <label htmlFor={id} className="ui-field-label">
          {label}
        </label>
      )}
      <div className="ui-input-wrap">
        <input
          id={id}
          type={resolvedType}
          aria-invalid={Boolean(error)}
          className={`ui-input ${isPassword ? "has-right-slot" : ""} ${
            error ? "is-invalid" : ""
          }`.trim()}
          {...rest}
        />
        {isPassword && (
          <button
            type="button"
            className="ui-input-toggle"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <FiEyeOff /> : <FiEye />}
          </button>
        )}
      </div>
      {error && (
        <span className="ui-field-error" role="alert">
          {error}
        </span>
      )}
      {!error && hint && <span className="ui-field-hint">{hint}</span>}
    </div>
  );
}

export default Input;
