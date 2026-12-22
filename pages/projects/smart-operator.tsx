import { BentoBoxGridItem } from "../../components/BentoItemBox";
import Layout from "../../components/Layout";
import SkillBadge from "../../components/SkillBadge";
import { CSharpSkillBadge, NavBox, LinkedInBox, GithubBox } from "../../components/BoxUtil";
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
            colSpanClass: "col-span-2 lg:col-span-3", rowSpanClass: "row-span-3 lg:row-span-4 xl:row-span-3", backgroundColor: 'bg-[#FFF1B0]',
            content: (
                <div>
                    <h2 className="text-xl font-semibold mb-2">WHAT/SOLUTION</h2>
                    <div className='lg:space-y-4 space-y-2'>

                        <p>Designed and developed an interface that a facility operator could use to monitor different assets.

                            Key functionality included:</p>

                        <p><span className="underline">Hierarchy panel:</span>
                            It lists every asset, you can click every asset to be zoomed to it,
                            it displays the status of the asset configured to that machinery's needs and a connected status to the broker sending over the telemetry data.

                        </p>
                        <p><span className="underline">Detailed asset panel:</span>
                            Shows the asset's name, it's live value and unit of measurement, a graph of what the history of the incoming values, information about what unit of measurement and thresholds that the asset's status corresponds to
                            the status of the asset according to the above measurements & thresholds and a feed time of when the last measurement came through to detect disconnection or staleness of the data feed.
                        </p>
                        <p><span className="underline">Visual view:</span>
                            Models of each asset that can be clicked in the view and the green arrow shows selection and it is zoomed on. Also upon clicking the asset (either in the view or in the hierarchy panel), the asset's detailed panel comes up. While the live feed of data comes through, the asset will change color from it's original color to yellow (warning) then to critical (red). </p>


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
        LinkedInBox(),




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
            colSpanClass: "col-span-2 lg:col-span-3", rowSpanClass: "row-span-1 lg:row-span-1 xl:row-span-1", backgroundColor: 'bg-[#F57195]',
            content: (
                <div>
                    <h2 className="text-xl font-semibold text-black">WHY/CHALLENGE</h2>
                    <div className='lg:space-y-4 space-y-2'>

                        <p className="text-black">With my interest in smart buildings, this was created to formally combine knowledge I learned from other projects about digital twins, hardware and Mosquitto to simulate what a smart building software would do.</p>


                    </div>
                </div>
            ),
        },


        {
            colSpanClass: "col-span-2 lg:col-span-2", rowSpanClass: "row-span-1", backgroundColor: 'bg-[#F59733]',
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



    ];

    return (
        <Layout items={projectsForBentoGrid} />
    );
}