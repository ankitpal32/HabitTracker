import Modal from "./Modal";
import Button from "./Button";

function ConfirmationDialog({
  isOpen,
  title = "Confirm Action",
  message,
  confirmLabel = "Delete",
  loading = false,
  onConfirm,
  onCancel
}) {
  return (
    <Modal isOpen={isOpen} onClose={onCancel} title={title}>
      <p style={{ margin: "0 0 18px", color: "var(--text-secondary)", fontSize: "14px" }}>
        {message}
      </p>
      <div className="modal-actions">
        <Button variant="secondary" onClick={onCancel} disabled={loading}>
          Cancel
        </Button>
        <Button variant="danger" onClick={onConfirm} loading={loading}>
          {loading ? "Deleting..." : confirmLabel}
        </Button>
      </div>
    </Modal>
  );
}

export default ConfirmationDialog;
