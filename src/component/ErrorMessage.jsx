function ErrorMessage({ message }) {
  return (
    <div className="projects-error">
      <span className="projects-error__number">ERROR</span>
      <p>{message}</p>
    </div>
  );
}

export default ErrorMessage;