'use client'

import Link from "next/link";
import Image from "next/image";
import posthog from "posthog-js";

interface Props {
    title: string;
    image: string;
    slug: string;
    location: string;
    date: string;
    time: string;
}

const EventCard = ({ title, image, slug, location, date, time }: Props) => {
    const handleClick = () => {
        posthog.capture('event_card_clicked', {
            event_title: title,
            event_slug: slug,
            event_location: location,
            event_date: date,
        })
    }

    return (
        <div>
            <Link href={`/event/${slug}`} id="event-card" onClick={handleClick}>
                <Image src={image} alt={title} width={410} height={300} className="" />
                <p className='title'>{title}</p>
            </Link>
            <div>
                <p className='location'>{location}</p>
                <p className='date'>{date}</p>
                <p className='time'>{time}</p>
            </div>
        </div>

    )
}

export default EventCard