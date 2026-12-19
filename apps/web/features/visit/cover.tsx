import Image from "next/image";
import cover from "@/public/mount.jpg";
import LoginTestimonials from "./testimonies";

export default function FormCover() {
  return (
    <div className="group relative hidden w-full md:flex">
      <div className="relative w-full overflow-hidden">
        <Image
          alt="Authentic, responsible adventure"
          className="absolute inset-0 h-full w-full object-cover"
          placeholder="blur"
          src={cover}
        />
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black/30" />

        {/* Content overlay */}
        <div className="relative z-10 flex h-full w-full flex-col items-center justify-center p-2 text-center">
          <div className="max-w-lg">
            <LoginTestimonials />
          </div>
        </div>
      </div>
    </div>
  );
}
