"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CarShowcase from "@/components/CarShowcase";
import AddCarForm from "@/components/AddCarForm";
import { cars } from "@/data/cars";
import { CarConfig } from "@/types";

export default function Home() {
  const [carList, setCarList] = useState<CarConfig[]>(cars);

  const handleAddCar = (newCar: CarConfig) => {
    setCarList((prev) => [...prev, newCar]);
  };

  const handleRemoveCar = (id: string) => {
    setCarList((prev) => prev.filter((car) => car.id !== id));
  };

  return (
    <main className="bg-dodge-black min-h-screen selection:bg-srt-red selection:text-white">
      <Navbar />

      {/* RENDER DYNAMIC CAR LIST */}
      {carList.map((car) => (
        <CarShowcase
          key={car.id}
          car={car}
          onRemove={handleRemoveCar}
        />
      ))}

      {/* ADD NEW CAR UI */}
      <AddCarForm onAdd={handleAddCar} />

      <Footer />
    </main>
  );
}
