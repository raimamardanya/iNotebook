
import React, { useContext } from "react";
import noteContext from "../context/notes/noteContext";

const Noteitem = (props) => {

    const context = useContext(noteContext);
    const { deleteNote } = context;

    const { note, updateNote } = props;

    const handleDelete = async () => {
        if (!note._id) {
            console.error("Note ID is missing");
            return;
        }

        await deleteNote(note._id);
    };

    const handleEdit = () => {
        if (!note._id) {
            console.error("Note ID is missing");
            return;
        }

        updateNote(note);
    };

    return (
        <div className="h-100">
            <div className="card h-100 shadow-sm border-0 rounded-4">
                <div className="card-body p-4">

                    <div className="d-flex justify-content-between align-items-start mb-3">

                        <h5 className="card-title fw-bold mb-0">
                            {note.title}
                        </h5>

                        <div className="d-flex gap-3">

                            {/* EDIT BUTTON */}
                            <button
                                type="button"
                                className="btn btn-link text-primary p-0"
                                title="Edit Note"
                                onClick={handleEdit}
                                data-bs-toggle="modal"
                                data-bs-target="#editModal"
                            >
                                <i className="far fa-edit"></i>
                            </button>

                            {/* DELETE BUTTON */}
                            <button
                                type="button"
                                className="btn btn-link text-danger p-0"
                                title="Delete Note"
                                onClick={handleDelete}
                            >
                                <i className="fa-solid fa-trash"></i>
                            </button>

                        </div>
                    </div>

                    <p
                        className="card-text text-secondary mb-3"
                        style={{
                            whiteSpace: "pre-wrap",
                            overflowWrap: "anywhere"
                        }}
                    >
                        {note.description}
                    </p>

                    <span className="badge bg-light text-primary border rounded-pill px-3 py-2">
                        {note.tag || "General"}
                    </span>

                </div>
            </div>
        </div>
    );
};

export default Noteitem;
