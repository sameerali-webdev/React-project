import { useState } from "react";
import { Plus } from "lucide-react";

import Cards from "./Cards";

const noteRejex = /^(?=\S)(?!.*\s$)[\p{L}\p{N}\p{M}\p{P}\p{S} ]{1,120}$/u;
const detailsRejex =
  /^(?=[A-Za-z\u0900-\u097F])(?!.*(.)\1{3,})[A-Za-z0-9\u0900-\u097F\s.,!?;:'"()-]{2,2000}$/u;

const NoteForm = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [error, setError] = useState("");
  const [detailError, setDetailError] = useState("");
  const [note, setNote] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    if (!noteRejex.test(trimmedTitle)) {
      setError("This field is required!");
      return;
    }

    const trimmedDetails = details.trim();
    if (!detailsRejex.test(trimmedDetails)) {
      setDetailError("contains invalid characters!");
      return;
    }

    setDetailError("");
    setError("");

    const copyNote = [...note];
    copyNote.push({ title: trimmedTitle, details: trimmedDetails });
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
            {error && <p className="text-red-600">{error}</p>}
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
            {detailError && <p className="text-red-600">{detailError}</p>}
            <button className="bg-blue-700 w-fit px-3 py-1 rounded-lg text-white flex items-center cursor-pointer self-end">
              <Plus size={28} /> Add Note
            </button>
          </form>
        </div>
        <div className="h-full flex flex-wrap justify-center gap-5 overflow-auto">
          {note.map((elem, idx) => {
            return (
              <Cards key={idx} title={elem.title} details={elem.details} />
            );
          })}
        </div>
      </section>
    </>
  );
};

export default NoteForm;
