
export default function Modal({
  isOpen,
  title,
  children,
  onConfirm,
  onCancel
}) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="modal-overlay">
      <div
        className="modal-box"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <h2 id="modal-title">{title}</h2>

        <div className="modal-content">
          {children}
        </div>

        <div className="modal-actions">
          <button
            type="button"
            className="danger-button"
            onClick={onConfirm}
          >
            Yes, Delete
          </button>

          <button
            type="button"
            className="primary-button"
            onClick={onCancel}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
