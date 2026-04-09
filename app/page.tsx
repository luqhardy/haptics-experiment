"use client";
import Image from "next/image";
import { useHaptic } from "use-haptic";

function HapticButton() {
  const { triggerHaptic } = useHaptic();
  return (
    <button 
      onClick={triggerHaptic}
      className="px-6 py-3 m-2 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 active:bg-blue-800 transition-colors shadow-md shadow-blue-500/20"
    >
      Feel Haptic
    </button>
  );
}

function HapticButtonStrong() {
  const { triggerHaptic } = useHaptic(200); // 200ms vibration instead of default 5ms

  return (
    <button 
      onClick={triggerHaptic}
      className="px-6 py-3 m-2 bg-red-600 text-white font-medium rounded-xl hover:bg-red-700 active:bg-red-800 transition-colors shadow-md shadow-red-500/20"
    >
      Feel MORE Haptic
    </button>
  );
}

function HapticButtonEvenStronger() {
  const { triggerHaptic } = useHaptic(500); // 200ms vibration instead of default 5ms

  return (
    <button 
      onClick={triggerHaptic}
      className="px-6 py-3 m-2 bg-orange-600 text-white font-medium rounded-xl hover:bg-orange-700 active:bg-orange-800 transition-colors shadow-md shadow-orange-500/20"
    >
      Feel EVEN MORE Haptic
    </button>
  );
}

function HapticButtonPulsing() {
  const { triggerHaptic } = useHaptic();

  const pulseHaptics = () => {
    // Attempt multiple rapid triggers (pulsing effect)
    triggerHaptic();
    setTimeout(triggerHaptic, 150);
    setTimeout(triggerHaptic, 300);
  };

  return (
    <button 
      onClick={pulseHaptics}
      className="px-6 py-3 m-2 bg-purple-600 text-white font-medium rounded-xl hover:bg-purple-700 active:bg-purple-800 transition-colors shadow-md shadow-purple-500/20"
    >
      Feel PULSING Haptic (iOS workaround)
    </button>
  );
}

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <HapticButton />
      <HapticButtonStrong />
      <HapticButtonEvenStronger />
      <HapticButtonPulsing />
    </div>
  );
}
