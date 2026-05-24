function Chat() {
  return (
    <div className="flex h-screen">

      <div className="w-1/4 bg-slate-900 p-5">
        <h1 className="text-2xl">Chats</h1>
      </div>

      <div className="flex-1 bg-slate-800 p-5 flex flex-col">

        <div className="flex-1">
          Messages Here
        </div>

        <div className="flex gap-3">

          <input
            type="text"
            placeholder="Type message"
            className="flex-1 p-3 rounded bg-slate-700"
          />

          <button className="bg-pink-500 px-5 rounded">
            Send
          </button>

        </div>
      </div>
    </div>
  );
}

export default Chat;