import React, { useState, useEffect } from 'react'

export default function ShowHidePassword({ setMetaData, currentMetaData }) {

  const myDetails = {
    qNumber: 5,
    title: "Todo List",
    description: "Build a simple todo app. ~ Requirements: Add new todos. Display todos in a list. Delete a todo Store todos using useState."
  };

  // Safe Metadata Sync via useEffect Hook
  useEffect(() => {
    if (setMetaData && currentMetaData?.qNumber !== myDetails.qNumber) {
      setMetaData(myDetails);
    }
  }, [setMetaData, currentMetaData]);

  const [newTodoText, setNewTodoText] = useState("");
  
  // 1. READ: Initialized state directly with items loaded from localStorage
  const [initList, setItemList] = useState(() => {
    const savedTodos = localStorage.getItem("initList");
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  // Added editId state to keep track of which item is being edited
  const [editId, setEditId] = useState(null);

  // 2. LocalStorage Persistence Sync Trigger
  useEffect(() => {
    localStorage.setItem("initList", JSON.stringify(initList));
  }, [initList]);

  // CREATE and UPDATE Action Controller
  const handleAddTodo = () => {
    if (newTodoText.trim() === "") return;

    if (editId) {
      // UPDATE: Mapping array to replace the modified item text
      const updatedList = initList.map((item) =>
        item.id === editId ? { ...item, item: newTodoText } : item
      );
      setItemList(updatedList);
      setEditId(null);
    } else {
      // CREATE: Pushing brand new element item payload onto array
      setItemList([...initList, { id: Date.now(), item: newTodoText }]);
    }
    
    setNewTodoText("");
  };

  // Preparation step to toggle edit state
  const handleEditInit = (todoItem) => {
    setNewTodoText(todoItem.item);
    setEditId(todoItem.id);
  };

  // DELETE operation handler
  const handleRemove = (id) => {
    const newList = initList.filter((item) => item.id !== id);
    setItemList(newList);
    
    // Safety check: If they delete the item currently being edited, reset input state
    if (editId === id) {
      setEditId(null);
      setNewTodoText("");
    }
  };

  return (
    <>
      <div className="max-w-md mx-auto p-6 bg-white rounded-2xl shadow-xl border border-slate-100">
        
        {/* Title Header */}
        <h1 className="text-xl font-black text-slate-800 tracking-tight mb-4 flex items-center gap-2">
          <span>📝</span> Todo List
        </h1>
        
        {/* Input Action Group Row */}
        <div className="flex gap-2 mb-6">
          <input 
            type="text" 
            value={newTodoText}
            onChange={(e) => setNewTodoText(e.target.value)}
            autoFocus={true}
            placeholder={editId ? "Update task name..." : "Add a new task..."} 
            className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
          />
          <button 
            onClick={handleAddTodo}
            className={`px-5 py-2.5 active:scale-95 text-white font-bold text-sm rounded-xl shadow-md transition-all duration-150 whitespace-nowrap ${
              editId 
                ? 'bg-amber-600 hover:bg-amber-700 shadow-amber-100' 
                : 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-100'
            }`}
          >
            {editId ? "Update Task" : "Add Task"}
          </button>
        </div>

        {/* Ordered / Structured Task List Rendering Container */}
        <ul className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
          {initList.length === 0 ? (
            /* Empty State Fallback Screen Illustration Text */
            <p className="text-center text-sm text-slate-400 py-6 italic">
              All caught up! No tasks left.
            </p>
          ) : (
            initList.map(singleItem => (
              <li 
                key={singleItem.id}
                className={`flex items-center justify-between p-3.5 border rounded-xl group transition-all duration-150 ${
                  editId === singleItem.id 
                    ? 'bg-amber-50/40 border-amber-200' 
                    : 'bg-slate-50 border-slate-100 hover:border-slate-200'
                }`}
              >
                <span className="text-sm font-medium text-slate-700 break-all pr-4">
                  {singleItem.item}
                </span>
                
                <div className="flex items-center gap-1.5 shrink-0 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-150">
                  {/* EDIT Action Trigger Trigger */}
                  <button 
                    type="button" 
                    onClick={() => handleEditInit(singleItem)}
                    className="px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-700 font-semibold text-xs rounded-lg active:scale-95 transition-all duration-150"
                  >
                    Edit
                  </button>

                  {/* REMOVE Action Button */}
                  <button 
                    type="button" 
                    onClick={() => handleRemove(singleItem.id)}
                    className="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 font-semibold text-xs rounded-lg active:scale-95 transition-all duration-150"
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))
          )}
        </ul>

      </div>
    </>
  );
}