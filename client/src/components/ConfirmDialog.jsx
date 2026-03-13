export default function ConfirmDialog({ message, onConfirm, onCancel, confirming }) {
  return (
    <div>
      <p className="confirm-text">{message}</p>
      <div className="form-actions">
        <button type="button" className="btn-secondary" onClick={onCancel} disabled={confirming}>
          Cancel
        </button>
        <button type="button" className="btn-danger" onClick={onConfirm} disabled={confirming}>
          {confirming ? 'Deleting…' : 'Delete'}
        </button>
      </div>
    </div>
  );
}
