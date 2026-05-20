function Loader({ label }) {
  return (
    <div className="loader-overlay" role="status" aria-live="polite">
      <div className="loader-orb" />
      <span>{label}</span>
    </div>
  );
}

export default Loader;

