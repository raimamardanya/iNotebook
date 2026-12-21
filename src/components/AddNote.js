
import { useContext, useState } from 'react';
import noteContext from '../context/notes/noteContext';

const AddNote = () => {
    const context = useContext(noteContext);
    const { addNote } = context;

    const [note, setNote] = useState({
        title: "",
        description: "",
        tag: ""
    });

    const [error, setError] = useState("");

    const handleClick = (e) => {
        e.preventDefault();

        if (note.title.trim() === "") {
            setError("Title cannot be empty");
            return;
        }

        if (note.title.trim().length < 3) {
            setError("Title must be at least 3 characters");
            return;
        }

        if (note.description.trim() === "") {
            setError("Description cannot be empty");
            return;
        }

        if (note.description.trim().length < 5) {
            setError("Description must be at least 5 characters");
            return;
        }

        addNote(
            note.title.trim(),
            note.description.trim(),
            note.tag.trim() || "General"
        );

        setNote({
            title: "",
            description: "",
            tag: ""
        });

        setError("");
    };

    const onChange = (e) => {
        setError("");

        setNote({
            ...note,
            [e.target.name]: e.target.value
        });
    };

    return (
        <div className="container my-5">
            <div className="card shadow-sm border-0 rounded-4">
                <div className="card-body p-4 p-md-5">

                    <div className="mb-4">
                        <h2 className="fw-bold mb-2">Add a Note</h2>
                        <p className="text-muted mb-0">
                            Create and save your personal notes securely.
                        </p>
                    </div>

                    <form onSubmit={handleClick}>

                        <div className="mb-4">
                            <label htmlFor="title" className="form-label fw-semibold">
                                Title
                            </label>

                            <input
                                type="text"
                                className="form-control"
                                id="title"
                                name="title"
                                placeholder="Enter note title"
                                value={note.title}
                                onChange={onChange}
                            />
                        </div>

                        <div className="mb-4">
                            <label htmlFor="description" className="form-label fw-semibold">
                                Description
                            </label>

                            <textarea
                                className="form-control"
                                id="description"
                                name="description"
                                rows="4"
                                placeholder="Write your note here..."
                                value={note.description}
                                onChange={onChange}
                            />
                        </div>

                        <div className="mb-4">
                            <label htmlFor="tag" className="form-label fw-semibold">
                                Tag
                            </label>

                            <input
                                type="text"
                                className="form-control"
                                id="tag"
                                name="tag"
                                placeholder="e.g. Work, Personal, Study"
                                value={note.tag}
                                onChange={onChange}
                            />
                        </div>

                        {error && (
                            <div className="alert alert-danger py-2">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            className="btn btn-primary px-4 py-2 rounded-3"
                        >
                            <i className="fa-solid fa-plus me-2"></i>
                            Add Note
                        </button>

                    </form>
                </div>
            </div>
        </div>
    );
};

export default AddNote;
