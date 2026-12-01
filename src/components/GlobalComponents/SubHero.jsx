import Image from "next/image";

const SubHero = ({ img,title, description }) => {
    return ( 
        <section>
            <Image src={img} alt={title} width={1920} height={1080} />
            <div>
                <h1>{title}</h1>
                <p>{description}</p>
            </div>

        </section>
     );
};
 
export default SubHero;