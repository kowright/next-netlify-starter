import { BentoBoxGridItem } from "../../components/BentoItemBox";
import Layout from "../../components/Layout";
import { SiNextdotjs, SiReact, SiTypescript } from "react-icons/si";
import SkillBadge from "../../components/SkillBadge";
import { NavBox, LinkedInBox, GithubBox } from "../../components/BoxUtil";
import { ImageCarousel } from "../../components/ImageCarousel";

export default function PortfolioPage() {

    const projectsForBentoGrid: BentoBoxGridItem[] = [
        {
            colSpanClass: "col-span-2 lg:col-span-3", rowSpanClass: "row-span-3 lg:row-span-3",
            content: (
                <>
                    <h2 className="text-xl font-semibold mb-2">PICTURES</h2>
                    <div className="flex-1 rounded-lg overflow-hidden">
                        <ImageCarousel imageSources={['/portfolio/aboutme.png', '/portfolio/homemobile.png']} /> 

                    </div>
                </>
            ),
        },
        {
            colSpanClass: "col-span-2 lg:col-span-3", rowSpanClass: "row-span-1", backgroundColor: 'bg-[#C28AE0]',
            content: (
                <>
                    <h2 className="text-4xl font-black mb-2">PORTFOLIO</h2>

                    <p className="flex-1">2026</p>
                </>
            ),
        },





        {
            colSpanClass: "col-span-2 lg:col-span-3", rowSpanClass: "row-span-1 lg:row-span-1", backgroundColor: 'bg-[#F59733]',
            content: (
                <div>

                    <h2 className="text-xl font-semibold mb-2">STACK</h2>
                    <div className='flex flex-row gap-2 xl:gap-4 flex-wrap'>
                        <SkillBadge icon={<SiNextdotjs size={18} color="#FFFFFF" />} label="NEXT.JS" invert />
                        <SkillBadge icon={<SiTypescript size={18} color="#3178C6" />} label="TYPESCRIPT" />
                        <SkillBadge icon={<SiReact color="#61DAFB" />} label="REACT" />

                        

                    </div>

                </div>
            ),
        },


        NavBox('PROJECTS', '/projects', 'bg-[#28B2F4]', 'View Projects Page'),

        GithubBox('https://github.com/kowright/next-netlify-starter'),

        LinkedInBox(),




        {
            colSpanClass: "col-span-2 lg:col-span-2", rowSpanClass: "row-span-3", backgroundColor: 'bg-[#FFF1B0]',
            content: (
                <div className='lg:space-y-4 space-y-2'>
                    <h2 className="text-xl font-semibold">WHAT</h2>

                    <p>This is a  public portfolio website to showcase projects and skills I have gained over the years. It was inspired by Neo-Brutalist style and bento box UI organization; the design, layout and information will change as it is updated so pictures may not reflect current website.</p>
                <p>This is a curated user experience with micro-animations on icons, navigational affordances while featuring a creative, simple but professional design on every page.</p>

                    

                </div>
            ),
        },


        {
            colSpanClass: "col-span-2 lg:col-span-2", rowSpanClass: "row-span-1", backgroundColor: 'bg-[#F57195]',
            content: (
                <div className='lg:space-y-4 space-y-2'>
                    <h2 className="text-xl font-semibold mb-2">WHY</h2>

                    <p>
                        I wanted to recreate my portfolio with a better design and try using Next.js to create it. 
                        </p>
                 
                
                </div>
            ),
        },





        {
            colSpanClass: "col-span-2 lg:col-span-2", rowSpanClass: "row-span-2 lg:row-span-2", backgroundColor: 'bg-[#8AD86E]',
            content: (
                <div className='space-y-2'>
                    <h2 className="text-xl font-semibold text">IMPACT</h2>
                    <p>A responsive website created by me that can be continuously updated.</p>
                    <p>A more cost-effective solution to website builders.</p>
                    <p>Explored the Next.js framework and now I am more similar with it.</p>
                </div>
            ),
        },



    ];

    return (
        <Layout items={projectsForBentoGrid} />
    );
}