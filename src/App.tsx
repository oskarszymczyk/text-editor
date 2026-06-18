import { useRef, useEffect } from 'react';
import styles from './App.module.css';
import { Editor } from './editor/editor';

function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    return new Editor(canvas).start();
  }, []);

  return (
    <section className={styles.app}>
      <canvas ref={canvasRef} className={styles.editor} autoFocus={true} />
    </section>
  );
}

export default App;
