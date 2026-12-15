import Image from "next/image";

const SubHero = ({ img, title, description }) => {
  return (
    <section className="grid pb-15 md:pb-0">
      <Image src={img} alt={title} width={1920} height={1000} className="[grid-area:1/1] w-full h-auto" />
      <div className="[grid-area:1/1] rounded-sm primaryBackground self-center justify-self-center translate-y-1/2 z-10 w-[90%] p-4  md:self-center md:justify-self-end md:translate-y-0 md:w-[35%] md:mr-4 ">
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
};

export default SubHero;
