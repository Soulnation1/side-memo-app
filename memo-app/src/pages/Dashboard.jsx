import { useState } from "react";
import CreateNoteModal from "../components/CreateNoteModal";

const Dashboard = () => {
  const [notes, setNotes] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  const handleSave = (note) => {
    setNotes((prev) => [...prev, note]);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">My Notes</h2>

        <button
          onClick={() => setIsOpen(true)}
          className="bg-blue-500 text-white px-3 py-1 rounded"
        >
          + New Note
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {notes.map((note, index) => (
          <div key={index} className="p-4 bg-gray-100 rounded-xl shadow">
            <h3 className="font-semibold">{note.title}</h3>
            <p>{note.content}</p>
          </div>
        ))}
      </div>

      <CreateNoteModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onSave={handleSave}
      />
    </div>
  );
};

export default Dashboard;