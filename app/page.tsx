"use client";
import Image from "next/image";
import { useHaptic } from "use-haptic";

function HapticButton() {
  const { triggerHaptic } = useHaptic();
  return <button onClick={triggerHaptic}>Feel Haptic</button>;
}

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <HapticButton />
      <HapticButton />
      <HapticButton />
      <HapticButton />
      <HapticButton />
      <HapticButton />
      <HapticButton />
      <HapticButton />
      <HapticButton />
      <HapticButton />
    </div>
  );
}
