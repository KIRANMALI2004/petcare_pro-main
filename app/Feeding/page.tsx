"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import ReactMarkdown from "react-markdown"
export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [reply, setReply] = useState("");
  const [pet, setPet] = useState("");
  const [breed, setBreed] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [allergies, setAllergies] = useState("");
  const [loading, setLoading] = useState(false);

  const askAI = async () => {
    setLoading(true);
    const res = await fetch("/api/feeding", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({  pet, breed, age, gender, allergies }),
    });

    const data = await res.json();
    setReply(data.text);
    setLoading(false)
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white flex items-center justify-center p-6">
      <div className="w-full md:max-w-4xl max-w-2xl bg-gray-900/60 backdrop-blur-lg border border-gray-700 rounded-2xl shadow-lg p-6 space-y-4">
        <h1 className="text-2xl font-bold text-cyan-400 text-center">
          Ask AI Anything
        </h1>

        <div className="space-y-6 ">
        <div className="flex items-center justify-between gap-4">
          <label htmlFor="animal" className="text-2xl text-blue-400 font-bold">
            Pet:
          </label>
          <Input value={pet} onChange={(e) => setPet(e.target.value)} id="animal" placeholder="Dog or Cat" className="w-56" />
        </div>
        <div className="flex items-center justify-between  gap-4">
          <label htmlFor="animal" className="text-2xl text-blue-400 font-bold">
            Breed:
          </label>
          <Input
            value={breed} onChange={(e) => setBreed(e.target.value)}    
            id="animal"
            placeholder="Golden Retriever or Persian"
            className="w-56"
          />
        </div>
        <div className="flex items-center justify-between  gap-4">
          <label htmlFor="animal" className="text-2xl text-blue-400 font-bold">
            Age:
          </label>
          <Input value={age} onChange={(e) => setAge(e.target.value)} id="animal" placeholder="Age" className="w-56" />
        </div>
        <div className="flex items-center justify-between gap-4">
          <label htmlFor="animal" className="text-2xl text-blue-400 font-bold">
            Gender:
          </label>
          <Input value={gender} onChange={(e) => setGender(e.target.value)} id="animal" placeholder="Male or Female" className="w-56" />
        </div>
        <div className="flex items-center justify-between gap-4">
          <label htmlFor="animal" className="text-2xl text-blue-400 font-bold">
            Allergies
          </label>
          <Input
          value={allergies} onChange={(e) => setAllergies(e.target.value)}
            id="animal"
            placeholder="Food allergy or Flea allergy "
            className="w-56"
          />
        </div>
        {/* <Button className="w-full space-y-4">Submit</Button> */}
      </div>

        {/* <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Type your question..."
          className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 resize-none"
          rows={4}
        /> */}

        <button
          onClick={askAI}
          className="w-full py-3 cursor-pointer rounded-lg bg-white text-black font-semibold transition duration-200"
        >
          {loading ? "Loading..." : "Send"}

          
        </button>

        {reply && (
          <div className="mt-4 p-4 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-gray-300 text-lg">
              <span className="font-bold text-cyan-400">AI:</span>
              <ReactMarkdown>{reply}</ReactMarkdown>
               {/* {reply} */}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
