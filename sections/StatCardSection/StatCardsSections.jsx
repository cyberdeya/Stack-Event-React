import style from "./StatCardsSections.module.css"
import StatCard from "../../src/components/StatCard/StatCard.jsx";
import {faClock, faMicrophone, faPeopleGroup} from "@fortawesome/free-solid-svg-icons";

export default function StatCardsSection() {
    return (
        <section className={style.sectionContainer}>
            <h2 className={style.sectionTitle}>Overview</h2>
            <div className={style.grid}>
                <StatCard icon={faPeopleGroup} title="650 Participants"
                          description="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Soluta tempore, voluptates! Cupiditate dolorum expedita necessitatibus, perferendis similique sit soluta tenetur."/>
                <StatCard icon={faClock} title="24 Programs"
                          description="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Soluta tempore, voluptates! Cupiditate dolorum expedita necessitatibus, perferendis similique sit soluta tenetur."/>
                <StatCard icon={faMicrophone} title="11 Speaker"
                          description="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Soluta tempore, voluptates! Cupiditate dolorum expedita necessitatibus, perferendis similique sit soluta tenetur."/>
            </div>
        </section>

    );
}