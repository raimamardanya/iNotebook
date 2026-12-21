import { useContext, useEffect, useState } from "react";
import noteContext from "../context/notes/noteContext";
import Noteitem from "./Noteitem";
import AddNote from "./AddNote";

const Notes = () => {

    const context = useContext(noteContext);

    const {
        notes,
        getNotes,
        editNote
    } = context;

    // =========================
    // GET NOTES
    // =========================
    useEffect(() => {
        getNotes();
        // eslint-disable-next-line
    }, []);

    // =========================
    // EDIT NOTE STATE
    // =========================
    const [note, setNote] = useState({
        id: "",
        etitle: "",
        edescription: "",
        etag: ""
    });

    // ADDED: Validation error
    const [error, setError] = useState("");

    // =========================
    // CLICK EDIT ICON
    // =========================
    const updateNote = (currentNote) => {

        console.log("EDIT ICON CLICKED");
        console.log("Current Note:", currentNote);
        console.log("Current Note ID:", currentNote._id);

        // Clear previous error
        setError("");

        setNote({
            id: currentNote._id,
            etitle: currentNote.title,
            edescription: currentNote.description,
            etag: currentNote.tag
        });
    };

    // =========================
    // INPUT CHANGE
    // =========================
    const onChange = (e) => {

        // ADDED: Clear error when user starts correcting
        setError("");

        setNote({
            ...note,
            [e.target.name]: e.target.value
        });
    };

    // =========================
    // UPDATE BUTTON
    // =========================
    const handleClick = async () => {

        console.log("UPDATE BUTTON CLICKED");
        console.log("FINAL ID:", note.id);
        console.log("Title:", note.etitle);
        console.log("Description:", note.edescription);
        console.log("Tag:", note.etag);

        // Check ID
        if (!note.id) {
            console.error("ERROR: Note ID is empty");
            return;
        }

        // =========================
        // FRONTEND VALIDATION
        // =========================

        if (note.etitle.trim() === "") {
            setError("Title cannot be empty");
            return;
        }

        if (note.etitle.trim().length < 3) {
            setError("Title must be at least 3 characters");
            return;
        }

        if (note.edescription.trim() === "") {
            setError("Description cannot be empty");
            return;
        }

        if (note.edescription.trim().length < 5) {
            setError("Description must be at least 5 characters");
            return;
        }

        // If everything is valid
        setError("");

        // Call editNote
        await editNote(
            note.id,
            note.etitle,
            note.edescription,
            note.etag
        );

        console.log("NOTE UPDATED SUCCESSFULLY");

        // Close modal after successful update
        const modalElement = document.getElementById("editModal");

        if (modalElement) {
            const modal = window.bootstrap.Modal.getInstance(modalElement);

            if (modal) {
                modal.hide();
            }
        }
    };

    return (
        <>
            {/* =========================
                ADD NOTE
            ========================= */}
            <AddNote />

            {/* =========================
                EDIT MODAL
            ========================= */}
            <div
                className="modal fade"
                id="editModal"
                tabIndex="-1"
                aria-labelledby="editModalLabel"
                aria-hidden="true"
            >
                <div className="modal-dialog">
                    <div className="modal-content">

                        {/* MODAL HEADER */}
                        <div className="modal-header">

                            <h5
                                className="modal-title"
                                id="editModalLabel"
                            >
                                Edit Note
                            </h5>

                            <button
                                type="button"
                                className="btn-close"
                                data-bs-dismiss="modal"
                                aria-label="Close"
                            >
                            </button>

                        </div>

                        {/* MODAL BODY */}
                        <div className="modal-body">

                            {/* TITLE */}
                            <div className="mb-3">

                                <label
                                    htmlFor="etitle"
                                    className="form-label"
                                >
                                    Title
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    id="etitle"
                                    name="etitle"
                                    value={note.etitle}
                                    onChange={onChange}
                                />

                            </div>

                            {/* DESCRIPTION */}
                            <div className="mb-3">

                                <label
                                    htmlFor="edescription"
                                    className="form-label"
                                >
                                    Description
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    id="edescription"
                                    name="edescription"
                                    value={note.edescription}
                                    onChange={onChange}
                                />

                            </div>

                            {/* TAG */}
                            <div className="mb-3">

                                <label
                                    htmlFor="etag"
                                    className="form-label"
                                >
                                    Tag
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    id="etag"
                                    name="etag"
                                    value={note.etag}
                                    onChange={onChange}
                                />

                            </div>

                            {/* ADDED: ERROR MESSAGE */}
                            {error && (
                                <div className="text-danger mb-3">
                                    {error}
                                </div>
                            )}

                        </div>

                        {/* MODAL FOOTER */}
                        <div className="modal-footer">

                            <button
                                type="button"
                                className="btn btn-secondary"
                                data-bs-dismiss="modal"
                            >
                                Close
                            </button>

                            <button
                                type="button"
                                className="btn btn-primary"
                                onClick={handleClick}
                            >
                                Update Note
                            </button>

                        </div>

                    </div>
                </div>
            </div>

            {/* =========================
                YOUR NOTES
            ========================= */}
            
<div className="container my-5">

    <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap">
        <div>
            <h2 className="fw-bold mb-1">Your Notes</h2>
            <p className="text-muted mb-0">
                Manage all your personal notes in one place.
            </p>
        </div>

        <span className="badge bg-primary rounded-pill px-3 py-2">
            {notes.length} Notes
        </span>
    </div>

    {notes.length === 0 ? (
        <div className="text-center p-5 border rounded shadow-sm">
            <h4 className="text-secondary">No Notes Yet!</h4>
            <p className="text-muted mb-0">
                Start by adding your first note above.
            </p>
        </div>
    ) : (
        <div className="row g-4">
            {notes.map((note) => (
                <div className="col-12 col-md-6 col-lg-4" key={note._id}>
                    <Noteitem
                        note={note}
                        updateNote={updateNote}
                    />
                </div>
            ))}
        </div>
    )}

</div>

        </>
    );
};

export default Notes;