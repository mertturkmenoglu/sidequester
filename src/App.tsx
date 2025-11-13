import { useEffect, useState } from "react";

type Quest = {
  id: number;
  date: string;
  description: string;
};

function readFromStorage(): Quest[] {
  const data = localStorage.getItem("quests");

  if (data) {
    try {
      const parsed = JSON.parse(data);

      if (!Array.isArray(parsed)) {
        return [];
      }

      for (const item of parsed) {
        if (
          typeof item.id !== "number" ||
          typeof item.date !== "string" ||
          typeof item.description !== "string"
        ) {
          return [];
        }
      }

      return parsed;
    } catch {
      return [];
    }
  }

  return [];
}

function saveToStorage(quests: Quest[]) {
  localStorage.setItem("quests", JSON.stringify(quests));
}

function App() {
  const [quests, setQuests] = useState<Quest[]>(() => readFromStorage());
  const [text, setText] = useState("");

  useEffect(() => {
    saveToStorage(quests);
  }, [quests]);

  return (
    <main className="max-w-5xl mx-auto my-16">
      <h1 className="text-4xl text-[#34638a]">Side Quests</h1>
      <hr />

      <div className="grid grid-cols-2 gap-8 mt-8">
        <div className="border border-zinc-500 aspect-square p-4 overflow-y-auto">
          {quests.length === 0 ? (
            <p className="text-gray-500 text-center">No quests available.</p>
          ) : (
            <ul>
              {quests.map((quest) => (
                <li key={quest.id} className="mb-4">
                  {quest.description}
                  <br />
                  <span className="text-sm text-gray-500">
                    {new Date(quest.date).toLocaleString()}
                  </span>
                  <button
                    className="text-red-500 ml-8"
                    onClick={() => {
                      setQuests((prev) =>
                        prev.filter((q) => q.id !== quest.id)
                      );
                    }}
                  >
                    x
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <input
            type="text"
            placeholder="New quest description"
            className="w-full border border-zinc-400 p-2 mb-4"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button
            className="bg-[#34638a] text-white px-4 py-2"
            onClick={() => {
              setQuests((prev) => {
                if (text.trim() === "") return prev;
                const newQuest: Quest = {
                  id: Date.now(),
                  date: new Date().toISOString(),
                  description: text.trim(),
                };
                setText("");
                return [newQuest, ...prev];
              });
            }}
          >
            Add Quest
          </button>
        </div>
      </div>
    </main>
  );
}

export default App;
