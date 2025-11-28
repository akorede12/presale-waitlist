import Image from "next/image";

export default function Timeline() {
    return (
        <div className="w-full flex gap-3 md:gap-5 lg:gap-5 text-[#DEE2F7]"
            style={{ fontFamily: 'var(--font-atyp)' }}
        >
            <div id="iconColumn" className="">
                <Image
                    src={'/string.svg'}
                    height={10}
                    width={3}
                    className="mx-auto -mt-5 md:-mt-12 lg:-mt-12"
                    alt='timeline connector'
                />
                <Image
                    src={'/string.svg'}
                    height={10}
                    width={3}
                    className="mx-auto -mt-11 md:hidden md:-mt-12 lg:-mt-12"
                    alt='timeline connector'
                />
                <Image
                    src={'/flask.svg'}
                    height={10}
                    width={30}
                    className="mx-auto"
                    alt='development icon'
                />
                <Image
                    src={'/string.svg'}
                    height={10}
                    width={3}
                    className="mx-auto"
                    alt='timeline connector'
                />
                <Image
                    src={'/string.svg'}
                    height={10}
                    width={3}
                    className="mx-auto"
                    alt='timeline connector'
                />
                <Image
                    src={'/string.svg'}
                    height={10}
                    width={3}
                    className="mx-auto -mt-15 md:-mt-16 lg:-mt-16"
                    alt='timeline connector'
                />
                <Image
                    src={'/string.svg'}
                    height={10}
                    width={3}
                    className="mx-auto -mt-17 md:-mt-16 lg:-mt-16"
                    alt='timeline connector'
                />
                <Image
                    src={'/flask.svg'}
                    height={10}
                    width={30}
                    className="mx-auto"
                    alt='launch icon'
                />
                <Image
                    src={'/string.svg'}
                    height={10}
                    width={3}
                    className="mx-auto"
                    alt='timeline connector'
                />
                <Image
                    src={'/blankstring.svg'}
                    height={10}
                    width={3}
                    className="mx-auto"
                    alt='timeline connector'
                />
                <Image
                    src={'/blankstring.svg'}
                    height={10}
                    width={3}
                    className="mx-auto -mt-15 md:-mt-15 lg:-mt-15"
                    alt='timeline connector'
                />
                <Image
                    src={'/filledcode.svg'}
                    height={10}
                    width={30}
                    className="mx-auto"
                    alt='ecosystem icon'
                />
                <Image
                    src={'/blankstring.svg'}
                    height={10}
                    width={3}
                    className="mx-auto"
                    alt='timeline connector'
                />
                <Image
                    src={'/blankstring.svg'}
                    height={10}
                    width={3}
                    className="mx-auto"
                    alt='timeline connector'
                />
                <Image
                    src={'/blankstring.svg'}
                    height={10}
                    width={3}
                    className="mx-auto -mt-17 md:-mt-16 lg:-mt-16"
                    alt='timeline connector'
                />

                <Image
                    src={'/storage.svg'}
                    height={10}
                    width={30}
                    className="mx-auto"
                    alt='global icon'
                />
                <Image
                    src={'/blankstring.svg'}
                    height={10}
                    width={3}
                    className="mx-auto"
                    alt='timeline connector'
                />
                <Image
                    src={'/blankstring.svg'}
                    height={10}
                    width={3}
                    className="mx-auto "
                    alt='timeline connector'
                />
                <Image
                    src={'/blankstring.svg'}
                    height={10}
                    width={3}
                    className="mx-auto -mt-17 md:hidden md:-mt-16 lg:-mt-16"
                    alt='timeline connector'
                />
                <Image
                    src={'/blankflower.svg'}
                    height={10}
                    width={30}
                    className="mx-auto"
                    alt='future icon'
                />

            </div>
            <div className="">
                <h1 className="font-bold md:hidden lg:hidden text-3xl pt-5"> Development Timeline </h1>
                <h1 className="flex gap-2 pt-6"> Q3 2025
                    <Image
                        src={'/updown.svg'}
                        height={10}
                        width={20}
                        className=""
                        alt='expand icon'
                    />
                </h1>
                <div className='py-3 my-2 border-l-2 border-white relative'>
                    <div className='absolute inset-0 bg-gray-800 opacity-30'>
                    </div>
                    <div className='px-4 py-2 flex justify-between w-full relative'>
                        <span className='justify-start'>Platform Launch & Token Offering</span>
                        <span className='justify-end opacity-50'> Foundation</span>
                    </div>
                    <p className='px-4 py-2'>
                        Digital asset platform becomes operational <br />
                        $SALAM token distribution (65% allocated)<br />
                        Security protocols and compliance verification completed<br />
                    </p>
                </div>


                <div>
                    <h1 className="flex gap-2"> Q4 2025
                        <Image
                            src={'/caretupdown.svg'}
                            height={10}
                            width={20}
                            className=""
                            alt='expand icon'
                        />
                    </h1>
                    <div className='py-3 my-2 border-l-2 border-white relative'>
                        <div className='absolute inset-0 bg-gray-800 opacity-30'>
                        </div>
                        <div className='px-4 py-2 flex justify-between w-full relative'>
                            <span className='justify-start'>Salamander Network Infrastructure</span>
                            <span className='justify-end opacity-50'>Expansion</span>
                        </div>
                        <p className='px-4 py-2'>
                            Deploy optimized blockchain infrastructure<br />
                            Advanced security features and cross-platform compatibility<br />
                            Developer tools and integration framework released<br />
                        </p>
                    </div>
                </div>

                <div>
                    <h1 className="flex gap-2"> 2026
                        <Image
                            src={'/updown.svg'}
                            height={10}
                            width={20}
                            className=""
                            alt='expand icon'
                        />
                    </h1>
                    <div className='py-2 my-2 border-l-2 border-white relative'>
                        <div className='absolute inset-0 bg-gray-800 opacity-30'>
                        </div>
                        <div className='px-4 py-2 flex justify-between w-full relative'>
                            <span className='justify-start'>Platform Ecosystem Development</span>
                            <span className='justify-end opacity-50'> Growth</span>
                        </div>
                        <p className='px-4 py-2'>
                            1,000+ digital asset creators integrated<br />
                            Innovation grants and network incentives<br />
                            Community governance and exchange listings<br />
                        </p>
                    </div>
                </div>

                <div>
                    <h1 className="flex gap-2">2027 & Beyond
                        <Image
                            src={'/updown.svg'}
                            height={10}
                            width={20}
                            className=""
                            alt='expand icon'
                        />
                    </h1>
                    <div className='py-2 my-2 border-l-2 border-white relative'>
                        <div className='absolute inset-0 bg-gray-800 opacity-30'>
                        </div>
                        <div className='px-4 py-2 flex justify-between w-full relative'>
                            <span className='justify-start'>Global Market Integration</span>
                            <span className='justify-end opacity-50'> Maturity</span>
                        </div>
                        <p className='px-4 py-2'>
                            Strategic institutional and regulatory partnerships<br />
                            50,000+ digitized asset projects facilitated<br />
                            Intelligent asset valuation and analytics platform<br />
                        </p>
                    </div>
                </div>

                <h1 className="font-bold gap-3 flex">STRATEGIC ROADMAP
                </h1>
            </div>

        </div>
    )
}