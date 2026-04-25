import { useState, useEffect } from "react";
import CreateNoteModal from "../components/CreateNoteModal";
import { PencilIcon, Trash, Trash2 } from "lucide-react";

const Dashboard = () => {
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem("notes");
    return savedNotes ? JSON.parse(savedNotes) : [];
  });
  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const handleSave = (note) => {
    if (editingId !== null) {
      const index = notes.findIndex((n) => n.id === editingId);
      const updatedNotes = [...notes];
      updatedNotes[index] = {
        ...note,
        isPinned: updatedNotes[index].isPinned || false,
        id: editingId,
      };
      setNotes(updatedNotes);
      setEditingId(null);
    } else {
      setNotes((prev) => [
        ...prev,
        { ...note, isPinned: false, id: Date.now() },
      ]);
    }
  };

  const handleDelete = (id) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  const togglePin = (id) => {
    const updatedNotes = [...notes];
    const index = updatedNotes.findIndex((n) => n.id === id);
    updatedNotes[index].isPinned = !updatedNotes[index].isPinned;
    setNotes(updatedNotes);
  };

  const sortedNotes = [...notes].sort((a, b) => b.isPinned - a.isPinned);

  const filteredNotes = sortedNotes.filter((note) =>
    `${note.title} ${note.content}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase()),
  );

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6 gap-4">
        <h2 className="text-2xl font-bold   text-[#8a1945]">
          My <span className="text-[#8e4585]" >Notes</span> <PencilIcon className="inline pr-2" />{" "}
        </h2>

        <div className="flex gap-3 w-full md:w-auto">
          {/* Search */}
          <input
            type="text"
            placeholder="Search notes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="border px-4 py-2 rounded-lg w-full md:w-64 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          {/* Create Button */}
          <button
            onClick={() => {
              setIsOpen(true);
              setEditingId(null);
            }}
            className="bg-[#142749] text-white px-4 py-2 rounded-lg shadow hover:opacity-90 transition"
          >
            + New
          </button>
        </div>
      </div>

      {/* Empty State */}
      {filteredNotes.length === 0 ? (
        <div className="flex flex-col items-center justify-center mt-20 text-gray-500">
          <p className="text-lg font-medium">
            {searchTerm ? "No matching notes found." : "No notes yet"}
          </p>
          <p className="text-sm">
            {searchTerm
              ? "Try a different keyword"
              : "Click 'New' to create your first note"}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredNotes.map((note) => (
            <div
              key={note.id}
              className="bg-white p-5 rounded-2xl shadow-md hover:shadow-lg transition relative"
            >
              {/* Actions */}
              <div className="flex justify-between items-center mb-2 text-sm">
                <button
                  onClick={() => {
                    setEditingId(note.id);
                    setIsOpen(true);
                  }}
                  className="text-blue-500 hover:underline"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(note.id)}
                  className="text-red-500 hover:underline cursor-pointer"
                >
                  <Trash2 />
                </button>
              </div>

              {/* Content */}
              <h3 className="font-semibold text-lg mb-2 text-[#142749]">
                {note.title}
              </h3>
              <p className="text-gray-600 text-sm">{note.content}</p>

              {/* Pin */}
              <button
                onClick={() => togglePin(note.id)}
                className="absolute bottom-3 right-3 text-lg"
              >
                {note.isPinned ? "📌" : "📍"}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      <CreateNoteModal
        isOpen={isOpen}
        onClose={() => {
          setIsOpen(false);
          setEditingId(null);
        }}
        onSave={handleSave}
        existingNote={
          editingId !== null ? notes.find((n) => n.id === editingId) : null
        }
      />
    </div>
  );
};

export default Dashboard;
