import Link from "next/link";
import Image from "next/image";

interface Props {
    title: string;
    image: string;
    slug: string;
    location: string;
    date: string;
    time: string;
}

const EventCard = ({ title, image, slug, location, date, time }: Props) => {
    return (
        <div>
            <Link href={`/event/${slug}`} id="event-card">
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