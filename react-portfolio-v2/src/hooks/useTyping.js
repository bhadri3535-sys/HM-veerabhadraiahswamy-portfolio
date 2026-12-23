import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

// Types and deletes each word in turn. With reduced motion, shows the first word statically.
export function useTyping(words, { typeSpeed = 70, deleteSpeed = 35, pause = 1500 } = {}) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const word = words[index % words.length];
    let delay = deleting ? deleteSpeed : typeSpeed;

    if (!deleting && text === word) delay = pause;

    const id = setTimeout(() => {
      if (!deleting && text === word) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
      } else {
        setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
      }
    }, delay);
    return () => clearTimeout(id);
  }, [text, deleting, index, words, reduce, typeSpeed, deleteSpeed, pause]);

  return reduce ? words[0] : text;
}
