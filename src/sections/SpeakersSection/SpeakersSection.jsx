import style from "./SpeakersSection.module.css";
import { speakerData } from "../../Data/speakerData.jsx";
import SpeakerCard from "../../components/SpeakerCard/SpeakerCard.jsx";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function SpeakersSection() {
    return (
        <div className={style.section}>
            <h1 className={style.title}>
                Creative <span style={{ color: "var(--indigo)" }}>Speakers</span>
            </h1>
            <p className={style.description}>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Doloribus, laborum!
            </p>

            <Swiper
                modules={[Navigation,Autoplay]}
                spaceBetween={20}
                slidesPerView={1}
                navigation={true}
                autoplay={{ delay: 3000, disableOnInteraction: false }}
                breakpoints={{
                    640: { slidesPerView: 2, spaceBetween: 20 },
                    1024: { slidesPerView: 3, spaceBetween: 30 },
                }}
                className={style.swiperContainer}
            >
                {speakerData.map((item) => (
                    <SwiperSlide key={item.id || item.name} className={style.swiperSlideCustom}>
                        <SpeakerCard name={item.name} img={item.img} job={item.job} />
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}