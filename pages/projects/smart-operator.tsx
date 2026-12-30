import { BentoBoxGridItem } from "../../components/BentoItemBox";
import Layout from "../../components/Layout";
import SkillBadge from "../../components/SkillBadge";
import { CSharpSkillBadge, NavBox, GithubBox } from "../../components/BoxUtil";
import { ImageCarousel } from "../../components/ImageCarousel";
import { SiUnity, SiEclipsemosquitto, SiCplusplus } from "react-icons/si";

export default function SmartOperatorPage() {

    const imageSources: string[] = [
        '/facilityoperator/operator1.gif',
        '/facilityoperator/operator2room.gif',
        '/facilityoperator/operator2piping.gif',
        '/facilityoperator/operator2conveyor.gif'

    ]

    const projectsForBentoGrid: BentoBoxGridItem[] = [
        {
            colSpanClass: "col-span-2 lg:col-span-3", rowSpanClass: "row-span-3 lg:row-span-3",
            content: (
                <>
                    <h2 className="text-xl font-semibold mb-2">PICTURES</h2>
                    <div className="flex-1 rounded-lg overflow-hidden">
                        <ImageCarousel imageSources={imageSources} />
                    </div>
                </>
            ),
        },
        {
            colSpanClass: "col-span-2 lg:col-span-2", rowSpanClass: "row-span-1", backgroundColor: 'bg-[#C28AE0]',
            content: (
                <>
                    <h2 className="text-3xl lg:text-4xl font-black  mb-2">Smart Building Facility Operator</h2>

                    <p className="flex-1 ">2026</p>
                </>
            ),
        },

        GithubBox('https://github.com/kowright/smart-building-facility-operator'),

        {
            colSpanClass: "col-span-2 lg:col-span-3", rowSpanClass: "row-span-7 lg:row-span-5 xl:row-span-4 2xl:row-span-4", backgroundColor: 'bg-[#FFF1B0]',
            content: (
                <div>
                    <h2 className="text-xl font-semibold mb-2">WHAT/SOLUTION</h2>
                    <div className='lg:space-y-4 space-y-2'>

                        <p>Designed an program that a facility operator could use to monitor different assets.

                            Key functionality included:</p>

                        <p><span className="underline">Elements panel:</span>
                            On the left side, every asset is listed in the Elements panel. Every asset has its status and name displayed.
                            The bottom has the connection status to the broker that sends the telemetry data.
                        </p>
                        <p><span className="underline">Asset panel:</span>
                            On the right side, from the top, it shows the chosen asset's name, its live value with the abbreviation of unit of measurement for that live value and a graph of the history of the incoming data. Then under the graph is the unit of measurement written out without the abbreviation and the two thresholds that the asset's status corresponds to make the status go to the warning & critical states.
 Under the warning & critical thresholds, is the status that is calculated from the thresholds and live data. At the bottom is a feed which describes when the last measurement came through to detect disconnection or staleness of the data feed.
                        </p>
                        <p><span className="underline">Visual view:</span>
                            In the main view, models of each asset can be clicked in the view and the green arrow shows selection. Also upon clicking the asset (either in the view or in the Elements panel), the asset's detailed panel comes up and the asset is zoomed on. While the live feed of data comes through, the asset will change color from it's original color to yellow (warning) then to critical (red) depending on the asset's unique configuration.</p>


                    </div>
                </div>
            ),
        },


        {
            colSpanClass: "col-span-2 lg:col-span-2", rowSpanClass: "row-span-1 lg:row-span-1 xl:row-span-1", backgroundColor: 'bg-[#8AD86E]',
            content: (
                <div>
                    <h2 className="text-xl font-semibold">IMPACT</h2>
                    <p>Basic end to end understanding and prototype of a smart building system.</p>
                </div>
            ),
        },



        NavBox('PROJECTS', '/projects', 'bg-[#28B2F4]', 'View Projects Page'),
 




        {
            colSpanClass: "col-span-1 lg:col-span-1", rowSpanClass: "row-span-1 xl:hidden", backgroundColor: 'bg-[#C28AE0]',
            content: (
                <div className="flex items-center justify-center h-full">
                    <p className="break-words text-center text-black font-black lg:text-sm xl:text-md">
                        kortneybwright<wbr />@gmail.com
                    </p>
                </div>
            ),
        },


        {
            colSpanClass: "col-span-2 lg:col-span-2 xl:col-span-3", rowSpanClass: "row-span-1", backgroundColor: 'bg-[#F59733]',
            content: (
                <div>

                    <div>
                        <h2 className="text-xl font-semibold mb-2">STACK</h2>
                        <div className='flex flex-row gap-2 xl:gap-4 flex-wrap'>

                            <SkillBadge icon={< SiUnity size={18} color="#FFFFFF" />} label="UNITY" invert />
                            <SkillBadge icon={
                                <SiEclipsemosquitto size={18} color="#3C5280" />} label="Mosquitto" />
                            <SkillBadge icon={<SiCplusplus size={18} color="#A8B9CC" />} label="C++" />

                            <CSharpSkillBadge />
                        </div>

                    </div>

                </div>
            ),
        },



        {
            colSpanClass: "col-span-2 lg:col-span-3", rowSpanClass: "row-span-2 lg:row-span-1 xl:row-span-1", backgroundColor: 'bg-[#F57195]',
            content: (
                <div>
                    <h2 className="text-xl font-semibold text-black">WHY/CHALLENGE</h2>
                    <div className='lg:space-y-4 space-y-2'>

                        <p className="text-black">With my interest in smart buildings, this was created to formally combine knowledge I learned from other projects about digital twins, hardware and Mosquitto to simulate what a smart building software would do.</p>


                    </div>
                </div>
            ),
        },




    ];

    return (
        <Layout items={projectsForBentoGrid} />
    );
}