import React, { useContext } from 'react';
import { UndoRedoContext } from '../context/UndoRedoProvider';
//import '@fortawesome/fontawesome-free/css/all.min.css';

const UndoRedo = () => {

    const {past,present,future,handleChange,handleUndo,handleRedo} = useContext(UndoRedoContext);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">

      <h1 className="text-3xl font-bold">Text Undo / Redo</h1>

      <textarea
        value={present}
        onChange={handleChange}
        className="border-2 border-black p-2 w-80 h-32"
        placeholder="Start typing..."
      />

      <div className="flex gap-4">
        <button
          onClick={handleUndo}
          disabled={past.length === 0}
          className="px-4 py-2 bg-gray-500 text-white rounded disabled:opacity-50"
        >
          Undo
        </button>

        <button
          onClick={handleRedo}
          disabled={future.length === 0}
          className="px-4 py-2 bg-green-600 text-white rounded disabled:opacity-50"
        >
          Redo
        </button>
      </div>

    </div>
  );
};

export default UndoRedo;