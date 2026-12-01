import { IoCloseOutline } from "react-icons/io5";

const BackendProductCard = ({ id, title }) => {
    return ( 
        <section>
            <p>{title}</p>
            <p>Rediger</p>
            <IoCloseOutline />
        </section>
     );
}
 
export default BackendProductCard;