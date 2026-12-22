import { BentoBoxGridItem } from "../../components/BentoItemBox";
import Layout from "../../components/Layout";
import { SiNodedotjs, SiReact, SiTypescript } from "react-icons/si";
import SkillBadge from "../../components/SkillBadge";
import { GithubBox, NavBox } from "../../components/BoxUtil";
import { type CarouselMediaItem, MediaCarousel } from "../../components/ImageCarousel";

const mediaItems: CarouselMediaItem[] = [
    {
        type: "video",
        src: "https://res.cloudinary.com/drqmbimij/video/upload/v1797785384/Screen_Recording_20260315_203108_Expo_Go_axbj1c.mp4",
    },
    {
        type: "image",
        src: "/the-mind/the-mind-1.jpg",
        alt: "Home screen showing players list", // TODO FIX
    },
    {
        type: "image",
        src: "/the-mind/the-mind-2.jpg",
        alt: "Active game screen",
    },
    {
        type: "image",
        src: "/the-mind/the-mind-3.jpg",
        alt: "Active game screen",
    },
    {
        type: "image",
        src: "/the-mind/the-mind-4.jpg",
        alt: "Active game screen",
    },
    {
        type: "image",
        src: "/the-mind/the-mind-5.jpg",
        alt: "Active game screen",
    },
    {
        type: "image",
        src: "/the-mind/the-mind-6.jpg",
        alt: "Active game screen",
    },
    {
        type: "image",
        src: "/the-mind/the-mind-7.jpg",
        alt: "Active game screen",
    },
    {
        type: "image",
        src: "/the-mind/the-mind-8.jpg",
        alt: "Active game screen",
    },
    {
        type: "image",
        src: "/the-mind/the-mind-9.jpg",
        alt: "Active game screen",
    },
];
export default function TheMindPage() {

    const imageSources: string[] = [
        "/the-mind/the-mind-1.jpg",
        "/the-mind/the-mind-2.jpg",
        "/the-mind/the-mind-3.jpg",
        "/the-mind/the-mind-4.jpg",
        "/the-mind/the-mind-5.jpg",
        "/the-mind/the-mind-6.jpg",
        "/the-mind/the-mind-7.jpg",
    ]

    const projectsForBentoGrid: BentoBoxGridItem[] = [
        {
            colSpanClass: "col-span-2 lg:col-span-2", rowSpanClass: "row-span-3 lg:row-span-3", 
            content: (
                <>
                    <h2 className="text-xl font-semibold mb-2">MEDIA</h2>
                    <div className="flex-1 rounded-lg overflow-hidden">
                        <MediaCarousel items={mediaItems} />
                    </div>
                </>
            ),
        },
        {
            colSpanClass: "col-span-1 lg:col-span-2", rowSpanClass: "row-span-1", backgroundColor: 'bg-[#C28AE0]',
            content: (
                <>
                    <h2 className="text-4xl font-black mb-2">THE MIND</h2>

                    <p className="flex-1">2026</p>
                </>
            ),
        },
        GithubBox('https://github.com/kowright/the-mind'),
        NavBox('PROJECTS', '/projects', 'bg-[#28B2F4]', 'View Projects Page'),

        {
            colSpanClass: "col-span-2 lg:col-span-4", rowSpanClass: "row-span-7 lg:row-span-4", backgroundColor: 'bg-[#FFF1B0]',
            content: (
                <div>
                    <h2 className="text-xl font-semibold mb-2">WHAT/SOLUTION</h2>
                    <p className=" mb-2">Built a real-time multiplayer implementation of The Mind card game using React Native and a Node.js WebSocket server. To win, all players must put down their cards in numerical order without communicating with each other over 12 levels where each level, players get more cards in their hand to put down- making it harder to make the discard deck stay in order.</p>
                    <p className=" mb-2">Key features:</p>

                    <div className='lg:space-y-4 space-y-2'>
                        <p className="flex-1"> <span className="underline">Home Screen</span>: lists players' names when they join with navigation to the card game rules and optional game settings to make the game harder.</p>
                        <p><span className="underline">Ready screen</span>: lists the user's name at the top, shared lives, shared shurikens, shared game level, the user's cards and a reminder of the level rewards at the button.</p>
                        <p><span className="underline">Playing screen</span>: shows other players' names, how many cards they have, the cards the user has with a shuriken and pause button. The discard pile is shown in the middle and updates when players tap the line of cards in their hand or the PLAY CARD button.</p>
                        <p><span className="underline">Event screens</span>: overlays over the playing screens over every user at the same time to signnify something happened and gameplay must seize. There are screens for the different type of events- playing too early, playing too late, a shuriken was played, all users disconnected, paused game etc.</p>
                        <p></p>
                    </div>
                </div>
            ),
        },

        {
            colSpanClass: "col-span-2 lg:col-span-2", rowSpanClass: "row-span-1 lg:row-span-2", backgroundColor: 'bg-[#F59733]',
            content: (
                <div>
                    <h2 className="text-xl font-semibold mb-2">STACK</h2>
                    <div className='flex flex-row gap-2 xl:gap-4 flex-wrap'>

                        <SkillBadge label="WEBSOCKETS" />
                        <SkillBadge icon={<SiReact size={18} color="#06B6D4" />} label="REACT NATIVE" />
          
                        <SkillBadge icon={<SiTypescript size={18} color="#3178C6" />} label="TYPESCRIPT" />
                        <SkillBadge icon={<SiNodedotjs size={18} color="#5FA04E" />} label="NODE.JS" />
                        <SkillBadge label="EXPO" />


                    </div>

                </div>
            ),
        },

        {
            colSpanClass: "col-span-2 lg:col-span-4", rowSpanClass: "row-span-3 lg:row-span-2", backgroundColor: 'bg-[#8AD86E]',
            content: (
                <div className="flex xl:gap-4 flex-col">
                    <h2 className="text-xl font-semibold">IMPACT</h2>
                    <p>Learned how to design event-driven architectures, translating client actions into server-side events and broadcasting state updates efficiently.</p>
                    <p>Developed a deeper understanding of networking concepts such as message protocols and connection lifecycle management in multiplayer applications.</p>
                    <p>Gained better understanding of user needs during a usability test.</p>
                    <p>Determined how to translate an existing product into a digital one which included making decisions on how the art, gameplay and user experience of a physical game can be made virtual.</p>
                </div>
            ),
        },
    

        {
            colSpanClass: "col-span-2 lg:col-span-2", rowSpanClass: "row-span-1 lg:row-span-1", backgroundColor:'bg-[#F57195]',
            content: (
                <div>
                    <h2 className="text-xl font-semibold text-black mb-2">WHY/CHALLENGE</h2>

                    <p className="text-black flex-1">I wanted to recreate one of my favorite card games and learn about websockets.</p>
                    
                </div>
            ),
        },

    



    ];

    return (
        <Layout items={projectsForBentoGrid} />
    );
}