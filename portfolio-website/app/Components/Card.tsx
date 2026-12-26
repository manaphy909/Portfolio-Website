import Image from "next/image";

interface CardProp {
  title: string;
  description: string;
  thumbnail: string;
  focus: boolean;
}

function Card({ title, description, thumbnail, focus }: CardProp) {
  return (
    <div
      className={`container bg-amber-600 rounded ${focus ? "min-h-100 min-w-200" : "min-h-100 min-w-100"}`}
    >
      <div id="title">
        <h1>{title}</h1>
      </div>
      <div id="description">
        <p>{description}</p>
      </div>
      <div id="thumbnail" className="flex justify-end-safe">
        <Image
          src={thumbnail}
          alt="test"
          loading="eager"
          width={250}
          height={250}
        ></Image>
      </div>
    </div>
  );
}

export default Card;
