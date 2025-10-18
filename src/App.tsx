"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import music from "../public/kaash-paige-love-songs.mp3";

export const SuspenseApp = () => {
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  
  // ✅ FIX TYPESCRIPT - useRef<Audio>()
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // ✅ MÚSICA AUTOMÁTICA + BOTÃO RESERVA
  useEffect(() => {
    const audio = new Audio(music);
    audioRef.current = audio; // ✅ Agora aceita!
    audio.loop = true;
    audio.volume = 0.3;
    audio.preload = "auto";

    const playAudio = async () => {
      try {
        await audio.play();
        setIsPlaying(true);
        console.log("✅ MÚSICA TOCANDO!");
      } catch (error) {
        setIsPlaying(false);
      }
    };

    playAudio();
    return () => audio.pause();
  }, []);

  const handlePlayMusic = async () => {
    if (audioRef.current) { // ✅ Typescript feliz!
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch (error) {}
    }
  };

  const nextStep = () => setStep((prev) => prev + 1);

  const romanticCompliments = [
    "Você é MARAVILHOSA",
    "Você é GUERREIRA",
    "Ainda tem muita coisa boa pra acontecer na sua vida, não desista nunca minha flooooooooor. ",
    "Elogiar demais da problema, tu é uma tonha também. Mas com Amor <3",
    "Não sei, por quanto tempo vamos conversar.",
    "Não sei quando você vai surtar e sumir",
    "Mas indepente de qualquer coisa, gostei de conhecer você. Sempre que precisar já sabe."
  ];

  return (
    <div className="relative flex items-center justify-center min-h-screen bg-gradient-to-br from-pink-500 via-rose-500 to-purple-600 overflow-hidden text-white p-4">
      {/* 🎵 BOTÃO MÁGICO */}
      <Button
        onClick={handlePlayMusic}
        className="absolute top-4 right-4 z-50 bg-gradient-to-r from-pink-400 to-rose-500 hover:from-pink-500 hover:to-rose-600 text-white px-4 py-2 rounded-full shadow-lg transform hover:scale-110 transition-all"
        size="sm"
      >
        {isPlaying ? "🎵 Tocando" : "🎵 Tocar Música"}
      </Button>

      {/* Corações Flutuantes */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute text-2xl opacity-20 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${8 + Math.random() * 8}s`
            }}
          >
            💖
          </div>
        ))}
      </div>

      {/* Card Principal */}
      <Card className="relative bg-white/10 backdrop-blur-xl border-white/20 animate-floatCard max-w-md w-full shadow-2xl">
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
          <div className={`w-16 h-16 bg-gradient-to-r from-pink-400 to-rose-500 rounded-full flex items-center justify-center text-2xl animate-bounce ${
            isPlaying ? 'animate-pulse' : ''
          }`}>
            {isPlaying ? '🎵' : '💕'}
          </div>
        </div>

        {/* PASSO 1 */}
        {step === 0 && (
          <>
            <CardHeader className="text-center pt-8">
              <CardTitle className="text-4xl md:text-6xl font-script animate-pulse mb-2">💖</CardTitle>
              <CardDescription className="text-xl md:text-2xl font-light text-white/70">
                Como está seu coração?
              </CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center pb-8">
              <Button
                variant="default"
                size="lg"
                className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-lg px-8 py-6 rounded-full transform hover:scale-105 transition-all"
                onClick={nextStep}
              >
                Continuar ✨
              </Button>
            </CardContent>
          </>
        )}

        {/* PASSO 2 */}
        {step === 1 && (
          <>
            <CardHeader className="text-center pt-8">
              <CardTitle className="text-4xl md:text-6xl font-script animate-bounce mb-2">🥰</CardTitle>
              <CardDescription className="text-xl md:text-2xl font-light text-white/70">
                Está ansiosa?
              </CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center pb-8">
              <Button
                variant="default"
                size="lg"
                className="bg-gradient-to-r from-rose-500 to-purple-500 hover:from-rose-600 hover:to-purple-600 text-lg px-8 py-6 rounded-full transform hover:scale-105 transition-all"
                onClick={nextStep}
              >
                Sim! 💕
              </Button>
            </CardContent>
          </>
        )}

        {/* PASSO 3 */}
        {step === 2 && (
          <>
            <CardHeader className="text-center pt-8">
              <CardTitle className="text-4xl md:text-6xl font-script animate-pulse mb-2">✨</CardTitle>
              <CardDescription className="text-xl md:text-2xl font-light text-white/70">
                Então vamos começar?
              </CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center pb-8">
              <Button
                variant="default"
                size="lg"
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-lg px-8 py-6 rounded-full transform hover:scale-105 transition-all"
                onClick={nextStep}
              >
                Vamos! 🌹
              </Button>
            </CardContent>
          </>
        )}

        {/* PASSO 4 - INTRODUÇÃO ORIGINAL */}
        {step === 3 && (
          <>
            <CardHeader className="text-center pt-8">
              <CardTitle className="text-2xl md:text-3xl font-script mb-4">Mais uma vez no dia... 📜</CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4 pb-8 text-lg leading-relaxed max-w-xs mx-auto">
              <p className="text-white/90 italic">Quero te lembrar de algumas coisas que você já sabe, mas que talvez não escute muito.</p>
              <p className="text-rose-200 font-bold text-xl animate-pulse">E não é só que você é linda, ok? </p>
            </CardContent>
            <CardContent className="flex justify-center pb-8">
              <Button
                variant="default"
                size="lg"
                className="bg-gradient-to-r from-rose-400 to-pink-500 hover:from-rose-500 hover:to-pink-600 text-lg px-8 py-6 rounded-full transform hover:scale-105 transition-all"
                onClick={nextStep}
              >
                OK 🌸
              </Button>
            </CardContent>
          </>
        )}

        {/* PASSOS 5-12 - TODOS OS ELOGIOS! */}
        {step >= 4 && step <= 11 && (
          <>
            <CardHeader className="text-center pt-8">
              <CardTitle className="text-3xl md:text-4xl font-script text-white/60 bg-clip-text bg-gradient-to-r from-rose-400 to-pink-500 animate-pulse">
                {romanticCompliments[step - 4]}
              </CardTitle>
              <CardDescription className="text-blue-200 italic mt-4 text-sm">
                E digo mais......
              </CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center pb-8">
              <Button
                variant="default"
                size="lg"
                className="bg-gradient-to-r from-pink-400 to-rose-500 hover:from-pink-500 hover:to-rose-600 text-lg px-8 py-6 rounded-full transform hover:scale-105 transition-all"
                onClick={nextStep}
              >
                💕 Ok
              </Button>
            </CardContent>
          </>
        )}

        {/* PASSO FINAL */}
        {step === 12 && (
          <>
            <CardHeader className="text-center pt-8">
              <CardTitle className="text-3xl md:text-4xl font-script mb-4">🌹</CardTitle>
              <CardDescription className="text-xl text-rose-200">
                Nesse tempo que estou te conhecendo, uma das coisas que mais pude perceber e que você tem um valor muito grande. E não é externo é interno.<br />
                Todo meu tratamento e carinho com você, todo cuidado e zelo é demonstrando isso da melhor forma, com que eu faço de melhor. Você significa muito, e é isso.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center pb-8 space-y-4">
              <p className="text-lg font-light italic text-white/80">Beijos beijos flor da meia noite.  ✨</p>
              <div className="flex justify-center space-x-2">
                <span className="text-2xl">👑</span>
                <span className="text-2xl">🌟</span>
              </div>
            </CardContent>
          </>
        )}
      </Card>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(100vh) rotate(0deg); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(-100px) rotate(360deg); opacity: 0; }
        }
        @keyframes floatCard {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float { animation: float linear infinite; }
        .animate-floatCard { animation: floatCard 6s ease-in-out infinite; }
        .font-script { font-family: 'Dancing Script', cursive; }
      `}</style>
    </div>
  );
};