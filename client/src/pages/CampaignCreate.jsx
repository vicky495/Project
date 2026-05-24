function CampaignCreate() {
  return (
    <div className="flex justify-center items-center h-screen">

      <div className="bg-slate-800 p-10 rounded-xl w-[500px]">

        <h1 className="text-3xl mb-5">
          Create Campaign
        </h1>

        <input
          type="text"
          placeholder="Campaign Title"
          className="w-full p-3 mb-4 rounded bg-slate-700"
        />

        <textarea
          placeholder="Description"
          className="w-full p-3 mb-4 rounded bg-slate-700"
        />

        <input
          type="number"
          placeholder="Budget"
          className="w-full p-3 mb-4 rounded bg-slate-700"
        />

        <button className="bg-pink-500 w-full py-3 rounded">
          Publish Campaign
        </button>

      </div>
    </div>
  );
}

export default CampaignCreate;