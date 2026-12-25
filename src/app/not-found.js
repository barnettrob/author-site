import Image from "next/image";
import Link from "next/link";
import ratImage from "../images/rat404.jpg";

export default function NotFoundPage() {
  return (
    <>
      <h1 className="h3 mt-5">Looking for something?</h1>
      <p>
        Let&apos;s get you back <Link href="/">home</Link>.
      </p>
      <div className="mt-5">
        <Image src={ratImage} alt="Page not found" className="lost-image" />
      </div>
      <div className="fst-italic text-muted fs-6">
        Image courtesy of Calista Barnett
      </div>
    </>
  );
}
