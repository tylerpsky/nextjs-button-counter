"use client";
import Counter from "../components/Counter";

export default function Home() {
  return (
    <main style={styles.main}>
      <h1 style={styles.title}>Next.js Button Counter</h1>
      <section style={styles.section}>
        <h2>Default Counter</h2>
        <Counter />
      </section>
      <section style={styles.section}>
        <h2>Custom Counter (start at 5, step 2)</h2>
        <Counter initialCount={5} initialStep={2} />
      </section>
    </main>
  );
}

const styles = {
  main: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "sans-serif",
    padding: "2rem",
  },
  title: {
    fontSize: "2rem",
    marginBottom: "2rem",
  },
  section: {
    marginBottom: "2rem",
    textAlign: "center",
  },
};