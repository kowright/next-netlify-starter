import { BentoBoxGridItem } from "../../components/BentoItemBox";
import Layout from "../../components/Layout";
import {  SiUnity, SiArduino, SiMqtt, SiEclipsemosquitto, SiCplusplus, SiPython } from "react-icons/si";
import SkillBadge from "../../components/SkillBadge";
import { NavBox, CSharpSkillBadge, GithubBox } from "../../components/BoxUtil";
import VideoPlayer from "../../components/VideoPlayer";

export default function BidirectionalPage() {



    const video = "https://res.cloudinary.com/drqmbimij/video/upload/v1797449321/20261123_161351_t9c1cv.mp4"


    const projectsForBentoGrid: BentoBoxGridItem[] = [
        {
            colSpanClass: "col-span-2 lg:col-span-3", rowSpanClass: "row-span-3 lg:row-span-3",
            content: (
                <>
                    <h2 className="text-xl font-semibold mb-2">VIDEO</h2>
                    <div className="flex-1 rounded-lg overflow-hidden">
                        <VideoPlayer videos={[video]} />

                    </div>
                </>
            ),
        },
        {
            colSpanClass: "col-span-2 lg:col-span-2", rowSpanClass: "row-span-1", backgroundColor: 'bg-[#C28AE0]',
            content: (
                <>
                    <h2 className="text-4xl md:text-3xl lg:text-2xl xl:text-4xl font-black">BIDIRECTIONAL DIGITAL TWIN</h2>

                    <p className="flex-1">2026</p>
                </>
            ),
        },

        NavBox('PROJECTS', '/projects', 'bg-[#28B2F4]', 'View Projects Page'),




        {
            colSpanClass: "col-span-2 lg:col-span-3", rowSpanClass: "row-span-3 lg:row-span-3", backgroundColor: 'bg-[#FFF1B0]',
            content: (
                <div>
                    <h2 className="text-xl font-semibold mb-2">WHAT/SOLUTION</h2>
                    <div className='lg:space-y-4 space-y-2'>
                    <p>
                        Unity app that lets the user control the physical servo using either physical or digital buttons.
                    </p>
                    <p>Key features:</p>

                    <p>
                        You can press the physical button, and its corresponding digital button will highlight and move the servo digitally and physically to the specified angle.
                    </p>
                    <p>
                        Pressing the digital button will also move the physical servo to the specified angle.
                    </p>
                    <p>
                        The digital view will also let you know if disconnection occurs and reconnect automatically while updating the status on screen.
                    </p>

                    </div>
                </div>
            ),
        },
        {
            colSpanClass: "col-span-2 lg:col-span-1", rowSpanClass: "row-span-2 lg:row-span-3", backgroundColor: 'bg-pink-200',
            content: (
                <div>
                    <h2 className="text-xl font-semibold">STACK</h2>
                    <div className='flex flex-row gap-2 xl:gap-4 flex-wrap'>

                        <SkillBadge icon={< SiUnity size={18} color="#FFFFFF" />} label="UNITY" invert />
                        <SkillBadge icon={<SiArduino size={18} color="#00878F" />} label="Arduino" />
                        <SkillBadge icon={<SiMqtt size={18} color="#660066" />} label="MQTT" />
                        <SkillBadge icon={
                            <SiEclipsemosquitto size={18} color="#3C5280" />} label="Mosquitto" />
                        <SkillBadge icon={<SiCplusplus size={18} color="#A8B9CC" />} label="C++" />
                        <SkillBadge icon={<SiPython size={18} color="#3776AB" />} label="PYTHON" />


                        <CSharpSkillBadge />
                    </div>

                </div>
            ),
        },

        {
            colSpanClass: "col-span-2 lg:col-span-2", rowSpanClass: "row-span-1 lg:row-span-2", backgroundColor: 'bg-[#F59733]',
            content: (
                <div>
                    <h2 className="text-xl font-semibold mb-2">HARDWARE</h2>
                    <div className='flex flex-row gap-2 xl:gap-4 flex-wrap'>

                        <SkillBadge label="ESP32 DevKit V1" />
                        <SkillBadge label="SG90 micro servo" />
                        <SkillBadge label="Tactile pushbuttons" />
                        <SkillBadge label="Breadboard" />
                    </div>

                </div>
            ),
        },

        {
            colSpanClass: "col-span-2 lg:col-span-3", rowSpanClass: "row-span-2 sm:row-span-1 lg:row-span-1", backgroundColor: 'bg-[#F57195]',
            content: (
                <div>
                    <h2 className="text-xl font-semibold text-black xl:mb-2">WHY/CHALLENGE</h2>

                    <p className="text-black">
                        I wanted to learn more about IoT, hardware and how smart buildings work. This project allowed me to experiment

                        with bridging physical and digital environments using a physical hardware kit and Unity.
                    </p>

                </div>
            ),
        },




 




        {
            colSpanClass: "col-span-2 lg:col-span-4", rowSpanClass: "row-span-2 lg:row-span-1", backgroundColor: 'bg-[#8AD86E]',
            content: (
                <div>
                    <h2 className="text-xl font-semibold">IMPACT</h2>
                    <p>
                        Delivered a working hardware-to-Unity project that gave me the knowledge for other digital twin projects and understanding more about digital twins & hardware in general. I understand the importance and have experience with JSON topics, connect guards, debouncing and firmware.
                    </p>
                </div>
            ),
        },





        GithubBox('https://github.com/kowright/temperature-humidity-digital-twin'),


    ];

    return (
        <Layout items={projectsForBentoGrid} />
    );
}