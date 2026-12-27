import Image, { type StaticImageData } from "next/image";

/** 도구 칸에서 잘라 낸 소품. 파일은 캡처의 2배 크기이고, 캡처의 1.4배로 보여 줍니다. */
export function Prop({ src, className }: { src: StaticImageData; className: string }) {
  return (
    <Image
      src={src}
      width={Math.round(src.width * 0.7)}
      height={Math.round(src.height * 0.7)}
      alt=""
      aria-hidden="true"
      unoptimized
      className={`prop ${className}`}
    />
  );
}
