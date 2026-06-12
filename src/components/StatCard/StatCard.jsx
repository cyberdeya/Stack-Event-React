import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import style from "./StatCard.module.css";

export default function StatCard ({icon, title, description}) {
    return (
        <div className={style.cardContainer}>
            <div>
                <FontAwesomeIcon icon={icon} className={style.icon} />
            </div>
            <div className={style.title}>{title}</div>
            <div className={style.description}>{description}</div>
        </div>
    )
}