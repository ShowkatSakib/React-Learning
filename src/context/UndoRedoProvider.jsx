import { createContext, useState} from "react";


const UndoRedoContext = createContext();


export const UndoRedoProvider = ({children}) =>{

    const [history, setHistory]= useState({
        past:[],       //store previous states
        present:"",   // current text
        future:[]     //store undone states
    })

    const {past, present,future}= history;    //object destructuring

// handle text change
const handleChange = (e) => {
    const newValue = e.target.value;

    setHistory({
      past: [...past, present],
      present: newValue,
      future: []
    });
  };



  // undo 
  const handleUndo = () => {
    if (past.length === 0) return; // nothing to undo

    const previous = past[past.length - 1];   // get last saved state from past
    const newPast = past.slice(0, -1);        // remove last item from past state

    setHistory({
      past: newPast,                  // set last past state er last item er ager item
      present: previous,             // set last past state
      future: [present, ...future]   // move current state to future
    });
  };



  // redo
  const handleRedo = () => {
    if (future.length === 0) return; // nothing to redo

    const next = future[0];          // get first future state
    const newFuture = future.slice(1); // remove first item from future

    setHistory({
      past: [...past, present],  // move past to current
      present: next,             // set first future state
      future: newFuture         //// set firsr future state er first item er porer item
    });
  };



    return(
        <UndoRedoContext.Provider value={{past,present,future,handleChange,handleUndo,handleRedo}}>
            {children}
        </UndoRedoContext.Provider>
    );
};
export default UndoRedoProvider;   

export {UndoRedoContext}   









