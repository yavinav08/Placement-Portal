import { useNavigate } from 'react-router-dom';
import styles from "./BackButton.module.css"

const BackButton = () =>{
    const navigate = useNavigate();
    return (
    <>
        <button className={`${styles.text}`} onClick={() => navigate(-1)}>&lt;&nbsp;Back</button>
    </>
    );
}

export default BackButton;