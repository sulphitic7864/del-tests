const Info = () => {
  return (
    <div>
      <dialog id="my_modal_3" className="modal">
        <div className="modal-box bg-[#B3CDCC]">
          <form method="dialog">
            <button className="btn btn-sm text-xl btn-circle btn-ghost absolute right-2 top-2">
              ✕
            </button>
          </form>
          <p className="text-center text-black font-semibold text-xl">
            Instruction
          </p>
          <hr />
          <h1 className="text-black p-4 mx-auto">
            This quiz is designed to test your ability to accurately identify
            and interpret emotions portrayed by individuals, landscapes, and
            symbolic designs in pictures.
            <br />
            <br />
            Look closely at each image and select the emotion(s) that you
            believe best represent(s) what is being conveyed.
            <br />
            <br />
            Choose the most fitting option(s) for each image based on your
            perception of the emotions being expressed.
          </h1>
        </div>
      </dialog>
    </div>
  );
}
export default Info