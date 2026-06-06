import { useState } from "react";

function App() {
  const [randomNumber, setRandomNumber] = useState(null);

  const generateRandomNumber = () => {
    const number = Math.floor(Math.random() * 100) + 1;
    setRandomNumber(number);
  };

  return (
    <section className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg text-center w-80">
        <h1 className="text-2xl font-bold mb-6">
          Random Number Generator
        </h1>

        {randomNumber === null ? (
          <p className="text-gray-500 mb-6">
            No number generated yet
          </p>
        ) : (
          <p className="text-5xl font-bold text-purple-600 mb-6">
            {randomNumber}
          </p>
        )}

        <button
          onClick={generateRandomNumber}
          className="bg-purple-500 text-white px-5 py-2 rounded-lg hover:bg-purple-600"
        >
          Generate Random Number
        </button>
      </div>
    </section>
  );
}

export default App;