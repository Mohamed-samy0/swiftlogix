import Image from "next/image";

export function Logo() {
  return (
    <div className="flex items-center gap-3">
      <Image src="/logo-mark.svg" alt="" width={40} height={40} priority />
      <span className="font-heading text-2xl font-[750] tracking-[-0.03em]">
        SwiftLogix
      </span>
    </div>
  );
}
