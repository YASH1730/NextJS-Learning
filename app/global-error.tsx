"use client";

function Error({ error, reset }) {
  return (
    <div className="text-3xl font-bold flex items-center gap-3 m-auto flex-col h-125 justify-center w-100">
      <span>Something went wrong! {error.message} </span>
      <button
        className="p-2 bg-amber-500 cursor-pointer"
        onClick={() => reset()}
      >
        Retry
      </button>
    </div>
  );
}

export default Error;
