
import React, { useState } from "react";
import NoteContext from "./noteContext";

const NoteState = (props) => {
    const host = "http://localhost:5000";

    const [notes, setNotes] = useState([]);
    const [alert, setAlert] = useState(null);

    const showAlert = (message, type) => {
        setAlert({ msg: message, type: type });

        setTimeout(() => {
            setAlert(null);
        }, 3000);
    };

    const getAuthHeaders = () => {
        const token = localStorage.getItem("auth-token");

        return {
            "Content-Type": "application/json",
            ...(token && { "auth-token": token })
        };
    };

    // Handle JSON and plain-text responses
    const handleResponse = async (response) => {
        const text = await response.text();

        let data;

        try {
            data = text ? JSON.parse(text) : {};
        } catch {
            data = { error: text || "Something went wrong" };
        }

        if (!response.ok) {
            const message =
                data.error ||
                data.errors?.map(err => err.msg).join(", ") ||
                "Request failed";

            throw new Error(message);
        }

        return data;
    };

    // Fetch all notes
    const getNotes = async () => {
        try {
            const response = await fetch(`${host}/api/notes/fetchallnotes`, {
                method: "GET",
                headers: getAuthHeaders()
            });

            const json = await handleResponse(response);

            setNotes(json);
            return true;

        } catch (error) {
            showAlert(error.message, "danger");
            return false;
        }
    };

    // Add a new note
    const addNote = async (title, description, tag) => {
        try {
            const response = await fetch(`${host}/api/notes/addnote`, {
                method: "POST",
                headers: getAuthHeaders(),
                body: JSON.stringify({ title, description, tag })
            });

            const note = await handleResponse(response);

            setNotes(prevNotes => [...prevNotes, note]);
            showAlert("Note added successfully", "success");
            return true;

        } catch (error) {
            showAlert(error.message, "danger");
            return false;
        }
    };

    // Delete a note
    const deleteNote = async (id) => {
        try {
            const response = await fetch(`${host}/api/notes/deletenote/${id}`, {
                method: "DELETE",
                headers: getAuthHeaders()
            });

            await handleResponse(response);

            setNotes(prevNotes =>
                prevNotes.filter(note => note._id !== id)
            );

            showAlert("Note deleted successfully", "success");
            return true;

        } catch (error) {
            showAlert(error.message, "danger");
            return false;
        }
    };

    // Edit a note
    const editNote = async (id, title, description, tag) => {
        try {
            const response = await fetch(`${host}/api/notes/updatenote/${id}`, {
                method: "PUT",
                headers: getAuthHeaders(),
                body: JSON.stringify({ title, description, tag })
            });

            const updatedNote = await handleResponse(response);

            setNotes(prevNotes =>
                prevNotes.map(note =>
                    note._id === id ? updatedNote : note
                )
            );

            showAlert("Note updated successfully", "success");
            return true;

        } catch (error) {
            showAlert(error.message, "danger");
            return false;
        }
    };

    return (
        <NoteContext.Provider value={{
            notes,
            setNotes,
            getNotes,
            addNote,
            deleteNote,
            editNote,
            showAlert,
            alert
        }}>
            {props.children}
        </NoteContext.Provider>
    );
};

export default NoteState;
