export default function DataStatus({ loading, error }) {
    if (loading) {
        return (
            <div className="data-status" role="status" aria-live="polite">
                <span className="loading-spinner" aria-hidden="true" />
                Loading endangered animal information from Firebase...
            </div>
        );
    }

    if (error) {
        return <div className="data-status error-message" role="alert">{error}</div>;
    }

    return null;
}
