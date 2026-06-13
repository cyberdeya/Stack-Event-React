import style from "./SpeakerCard.module.css"

export default function SpeakerCard({name, img, job}) {
    return (
        <div className={style.cardContainer}>
            <img className={style.img} src={img} alt={name} />
            <div className={style.name}>{name}</div>
            <div className={style.job}>{job}</div>
        </div>
    )
}