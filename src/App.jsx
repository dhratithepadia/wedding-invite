import { useState, useRef } from "react";
import Intro from "./Intro";
import Invitation from "./Invitation";

export default function App() {
  const [entered, setEntered] = useState(false);
  const audioRef = useRef(null);

  return (
    <>
      {!entered ? (
        <Intro onEnter={() => setEntered(true)} audioRef={audioRef} />
      ) : (
        <Invitation audioRef={audioRef} />
      )}
    </>
  );
}
