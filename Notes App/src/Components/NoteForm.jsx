import React, { useState } from "react";
import { Plus } from "lucide-react";
import { Trash } from "lucide-react";

const NoteForm = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [note, setNote] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();
    const copyNote = [...note];
    copyNote.push({ title, details });
    setNote(copyNote);

    console.log(copyNote);
    setDetails("");
    setTitle("");
  };

  const deleteNote = (idx) => {
    const copyNote = [...note];
    copyNote.splice(idx, 1);
    setNote(copyNote);
  };

  return (
    <>
      <section className="h-screen w-full flex flex-col items-center gap-10 p-10 bg-pink-200">
        <div className="flex justify-center bg-white p-10 rounded-2xl h-fit w-1/2">
          <form
            onSubmit={(e) => {
              submitHandler(e);
            }}
            className="flex flex-col gap-4 w-full p-4 "
          >
            <input
              className="border rounded p-2 "
              type="text"
              placeholder="Note Title"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
              }}
            />
            <textarea
              className="border rounded h-28 p-2"
              name=""
              id=""
              placeholder="Write your note here ..."
              value={details}
              onChange={(e) => {
                setDetails(e.target.value);
              }}
            ></textarea>
            <button className="bg-blue-700 w-fit px-3 py-1 rounded-lg text-white flex items-center cursor-pointer self-end">
              <Plus size={28} /> Add Note
            </button>
          </form>
        </div>
        <div className="h-full flex flex-wrap justify-center gap-5 overflow-auto">
          {note.map((elem, idx) => {
            return (
              <div key={idx}>
                <div className="bg-white flex flex-col gap-4 w-2xs h-48 p-4 rounded-2xl">
                  <h1 className="text-black font-semibold  text-lg">
                    {elem.title}
                  </h1>
                  <p className="text-xs text-gray-600 mt-3 ">{elem.details}</p>
                  <button
                    onClick={() => {
                      deleteNote(idx);
                    }}
                    className="flex items-center gap-2 w-fit bg-red-400 text-red-700 p-2 rounded cursor-pointer mt-4 text-sm "
                  >
                    <Trash size={20} /> Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
};

export default NoteForm;
