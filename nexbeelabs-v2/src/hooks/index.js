import { useState, useEffect, useRef } from "react";

/* ── Cursor tracking ── */
export function useCursor() {
  const cursorRef = useRef(null);
  const ringRef   = useRef(null);
  useEffect(() => {
    const move = (e) => {
      if (cursorRef.current) { cursorRef.current.style.left = e.clientX + "px"; cursorRef.current.style.top = e.clientY + "px"; }
      if (ringRef.current)   { ringRef.current.style.left  = e.clientX + "px"; ringRef.current.style.top  = e.clientY + "px"; }
    };
    const over = (e) => {
      if (e.target.closest("a,button")) {
        cursorRef.current?.classList.add("hovered");
        ringRef.current?.classList.add("hovered");
      }
    };
    const out = () => {
      cursorRef.current?.classList.remove("hovered");
      ringRef.current?.classList.remove("hovered");
    };
    window.addEventListener("mousemove", move);
    document.addEventListener("mouseover", over);
    document.addEventListener("mouseout",  out);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", over);
      document.removeEventListener("mouseout",  out);
    };
  }, []);
  return { cursorRef, ringRef };
}

/* ── Scroll reveal ── */
export function useReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.08 }
    );
    const t = setTimeout(() => {
      document.querySelectorAll(".reveal").forEach(el => obs.observe(el));
    }, 50);
    return () => { clearTimeout(t); obs.disconnect(); };
  });
}

/* ── Animated counter ── */
export function useCountUp(target, duration = 1200, inView) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let val = 0;
    const step  = target / (duration / 16);
    const timer = setInterval(() => {
      val += step;
      if (val >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(val));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, duration]);
  return count;
}

/* ── Typewriter ── */
export function useTypewriter(words) {
  const [text, setText]       = useState("");
  const [wordIdx, setWordIdx] = useState(0);

  useEffect(() => {
    let i = 0, deleting = false;
    const word = words[wordIdx];
    const timer = setInterval(() => {
      if (!deleting) {
        setText(word.slice(0, i + 1));
        i++;
        if (i === word.length) deleting = true;
      } else {
        setText(word.slice(0, i - 1));
        i--;
        if (i === 0) { deleting = false; setWordIdx(p => (p + 1) % words.length); }
      }
    }, deleting ? 40 : 80);
    return () => clearInterval(timer);
  }, [wordIdx]);         // eslint-disable-line

  return text;
}
