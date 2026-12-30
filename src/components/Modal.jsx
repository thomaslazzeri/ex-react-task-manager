const Modal = ({ isOpen, title, onClose, children }) => {
    if (!isOpen) return null;

    return (
        <div onClick={onClose}
            style={{
                position: "fixed",
                inset: 0,
                backgroundColor: "rgba(0, 0, 0, 0.5)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 1000,
            }}
        >
            <div
                onClick={(e) => e.stopPropagation()}
                style={{
                    backgroundColor: "#fff",
                    padding: "20px",
                    borderRadius: "8px",
                    minWidth: "320px",
                    maxWidth: "480px",
                    width: "90%",
                }}
            >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <h2 style={{ margin: 0 }}>{title}</h2>
                    <button type="button" onClick={onClose}>
                        X
                    </button>
                </div>
                <div style={{ marginTop: "16px" }}>{children}</div>
            </div>
        </div>
    );
};

export default Modal;