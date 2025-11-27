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
                    alt='logo'
                />
                <Image
                    src={'/string.svg'}
                    height={10}
                    width={3}
                    className="mx-auto -mt-11 md:hidden md:-mt-12 lg:-mt-12"
                    alt='logo'
                />
                <Image
                    src={'/flask.svg'}
                    height={10}
                    width={30}
                    className="mx-auto"
                    alt='logo'
                />
                <Image
                    src={'/string.svg'}
                    height={10}
                    width={3}
                    className="mx-auto"
                    alt='logo'
                />
                <Image
                    src={'/string.svg'}
                    height={10}
                    width={3}
                    className="mx-auto"
                    alt='logo'
                />
                <Image
                    src={'/string.svg'}
                    height={10}
                    width={3}
                    className="mx-auto -mt-15 md:-mt-16 lg:-mt-16"
                    alt='logo'
                />
                <Image
                    src={'/string.svg'}
                    height={10}
                    width={3}
                    className="mx-auto -mt-17 md:-mt-16 lg:-mt-16"
                    alt='logo'
                />
                <Image
                    src={'/flask.svg'}
                    height={10}
                    width={30}
                    className="mx-auto"
                    alt='logo'
                />
                <Image
                    src={'/string.svg'}
                    height={10}
                    width={3}
                    className="mx-auto"
                    alt='logo'
                />
                <Image
                    src={'/blankstring.svg'}
                    height={10}
                    width={3}
                    className="mx-auto"
                    alt='logo'
                />
                <Image
                    src={'/blankstring.svg'}
                    height={10}
                    width={3}
                    className="mx-auto -mt-15 md:-mt-15 lg:-mt-15"
                    alt='logo'
                />
                <Image
                    src={'/filledcode.svg'}
                    height={10}
                    width={30}
                    className="mx-auto"
                    alt='logo'
                />
                <Image
                    src={'/blankstring.svg'}
                    height={10}
                    width={3}
                    className="mx-auto"
                    alt='logo'
                />
                <Image
                    src={'/blankstring.svg'}
                    height={10}
                    width={3}
                    className="mx-auto"
                    alt='logo'
                />
                <Image
                    src={'/blankstring.svg'}
                    height={10}
                    width={3}
                    className="mx-auto -mt-17 md:-mt-16 lg:-mt-16"
                    alt='logo'
                />

                <Image
                    src={'/storage.svg'}
                    height={10}
                    width={30}
                    className="mx-auto"
                    alt='logo'
                />
                <Image
                    src={'/blankstring.svg'}
                    height={10}
                    width={3}
                    className="mx-auto"
                    alt='logo'
                />
                <Image
                    src={'/blankstring.svg'}
                    height={10}
                    width={3}
                    className="mx-auto "
                    alt='logo'
                />
                <Image
                    src={'/blankstring.svg'}
                    height={10}
                    width={3}
                    className="mx-auto -mt-17 md:hidden md:-mt-16 lg:-mt-16"
                    alt='logo'
                />
                <Image
                    src={'/blankflower.svg'}
                    height={10}
                    width={30}
                    className="mx-auto"
                    alt='logo'
                />

            </div>
            <div className="">
                <h1 className="font-bold md:hidden lg:hidden text-3xl pt-5"> Roadmap </h1>
                <h1 className="flex gap-2 pt-6"> Q3 2025
                    <Image
                        src={'/updown.svg'}
                        height={10}
                        width={20}
                        className=""
                        alt='logo'
                    />
                </h1>
                <div className='py-3 my-2 border-l-2 border-white relative'>
                    <div className='absolute inset-0 bg-gray-800 opacity-30'>
                    </div>
                    <div className='px-4 py-2 flex justify-between w-full relative'>
                        <span className='justify-start'>Launch & Presale</span>
                        <span className='justify-end opacity-50'> Phase 1</span>
                    </div>
                    <p className='px-4 py-2'>
                        RWA Launchpad goes live <br />
                        $SALAM presale rollout (65% complete)<br />
                        Smart contracts & audit finalized<br />
                    </p>
                </div>


                <div>
                    <h1 className="flex gap-2"> Q4 2025
                        <Image
                            src={'/caretupdown.svg'}
                            height={10}
                            width={20}
                            className=""
                            alt='logo'
                        />
                    </h1>
                    <div className='py-3 my-2 border-l-2 border-white relative'>
                        <div className='absolute inset-0 bg-gray-800 opacity-30'>
                        </div>
                        <div className='px-4 py-2 flex justify-between w-full relative'>
                            <span className='justify-start'>Salam L2 Chain</span>
                            <span className='justify-end opacity-50'>Phase 2</span>
                        </div>
                        <p className='px-4 py-2'>
                            Launch Optimism-based Layer-2 chain<br />
                            zk-proofs + cross-chain bridges<br />
                            Developer SDK & RWA API release<br />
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
                            alt='logo'
                        />
                    </h1>
                    <div className='py-2 my-2 border-l-2 border-white relative'>
                        <div className='absolute inset-0 bg-gray-800 opacity-30'>
                        </div>
                        <div className='px-4 py-2 flex justify-between w-full relative'>
                            <span className='justify-start'>Ecosystem Growth</span>
                            <span className='justify-end opacity-50'> Phase 3</span>
                        </div>
                        <p className='px-4 py-2'>
                            1,000+ RWA creators onboarded<br />
                            Developer grants & liquidity rewards<br />
                            DAO governance & major listings<br />
                        </p>
                    </div>
                </div>

                <div>
                    <h1 className="flex gap-2">2027 +
                        <Image
                            src={'/updown.svg'}
                            height={10}
                            width={20}
                            className=""
                            alt='logo'
                        />
                    </h1>
                    <div className='py-2 my-2 border-l-2 border-white relative'>
                        <div className='absolute inset-0 bg-gray-800 opacity-30'>
                        </div>
                        <div className='px-4 py-2 flex justify-between w-full relative'>
                            <span className='justify-start'>Global Adoption</span>
                            <span className='justify-end opacity-50'> Phase 4</span>
                        </div>
                        <p className='px-4 py-2'>
                            Institutional & government partnerships<br />
                            50,000+ tokenized projects<br />
                            AI-powered RWA valuation engine<br />
                        </p>
                    </div>
                </div>

                {/* <div>
            <h1 className="flex gap-2"> Q4 2024
            <Image 
                src={'/updown.svg'}
                height={10}
                width={20}
                className=""
                alt='logo'
                />    
            </h1>  
            <div className='py-2 my-2 border-l-2 border-white relative'>
                <div className='absolute inset-0 bg-gray-800 opacity-30'>
                </div>
                    <div className='px-4 py-2 flex justify-between w-full relative'>
                        <span className='justify-start'>Testing of asset assessment engine</span>
                        <span className='justify-end opacity-50'> QA TESTING</span>
                    </div>
                </div>
            </div> */}

                {/* <div>
            <h1 className="flex gap-2"> Q4 2024
            <Image 
                src={'/updown.svg'}
                height={10}
                width={20}
                className=""
                alt='logo'
                />    
            </h1>  
            <div className='py-2 my-2 border-l-2 border-white relative'>
                <div className='absolute inset-0 bg-gray-800 opacity-30'>
                </div>
                    <div className='px-4 py-2 flex justify-between w-full relative'>
                        <span className='justify-start'>Testing of asset assessment engine</span>
                        <span className='justify-end opacity-50'> QA TESTING</span>
                    </div>
                </div>
            </div> */}

                {/* <div>
            <h1 className="flex gap-2"> Q4 2024
            <Image 
                src={'/updown.svg'}
                height={10}
                width={20}
                className=""
                alt='logo'
                />    
            </h1> 
            <div className='py-2 my-2 border-l-2 border-white relative'>
                <div className='absolute inset-0 bg-gray-800 opacity-30'>
                </div>
                    <div className='px-4 py-2 flex justify-between w-full relative'>
                        <span className='justify-start'>Testing of asset assessment engine</span>
                        <span className='justify-end opacity-50'> QA TESTING</span>
                    </div>
                </div>
            </div> */}

                <h1 className="font-bold gap-3 flex">ROAD MAP
                </h1>
            </div>

        </div>
    )
}