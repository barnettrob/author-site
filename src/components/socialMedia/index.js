import FacebookIcon from "./icons/facebook";
import GoodReadsIcon from "./icons/goodreads";
import InstagramIcon from "./icons/instagram";
import TwitterIcon from "./icons/twitter";
import { getSocialMedia } from "../../lib/contentful";

const icons = {
    facebook: FacebookIcon,
    goodreads: GoodReadsIcon,
    instagram: InstagramIcon,
    twitter: TwitterIcon,
};

const SocialMedia = async () => {
    const socialMedia = await getSocialMedia();
    return (
        <>
            {socialMedia.map(social => {
                const Icon = icons[social.svgIdentifier];
                return (
                    <li className="p-3" key={social.id}>
                        <a
                            href={social.url}
                            className="text-decoration-none text-muted"
                        >
                            {Icon && <Icon />}
                            {social.title}
                        </a>
                    </li>
                )
        })}
        </>
    )
}

export default SocialMedia;