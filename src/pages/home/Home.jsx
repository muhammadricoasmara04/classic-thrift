import React from "react";
import Navbar from "../../components/Navbar";
import Carrousel from "../../pages/home/components/Carrousel";
export default function Home() {
  return (
    <div className="bg-white min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <section>
          <Carrousel />
        </section>
      </main>
    </div>
  );
}
