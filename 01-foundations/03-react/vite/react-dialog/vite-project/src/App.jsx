import { useState } from "react";

function App() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleOpenDialog = () => {
    return setIsDialogOpen(true);
  };

  function handleCloseDialog() {
    setIsDialogOpen(false);
  }

  return (
    <div className="App">
      <button
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        onClick={handleOpenDialog}>
        Open Dialog
      </button>

      {/* Notre dialog ici */}

      {isDialogOpen ? (
        <div className="h-screen w-screen fixed top-0 left-0 bg-black bg-opacity-10 flex items-center justify-center z-50 transition-opacity duration-300 ease-in-out">
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold mb-4">Dialog Title</h2>
            <p className="mb-4">This is the content of the dialog.</p>
            <button
              onClick={handleCloseDialog}
              className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">
              Close Dialog
            </button>
          </div>
        </div>
      ) : (
        <div>Dialog is closed</div>
      )}
    </div>
  );
}

export default App;
