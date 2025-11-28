'use client'
import WaitlistForm from './form'

export default function Waitlist() {
    return (
        <div className='pb-5'
        >
            <div id="header">
                <h1 className='w-full font-bold font-atyp text-[#DEE2F7] text-6xl lg:text-5xl md:text-5xl pb-5 pt-10'
                    style={{ fontFamily: 'var(--font-atyp)' }}
                > DIGITAL ASSET ECOSYSTEM </h1>
                <h1 className='w-full font-bold font-atyp text-6xl lg:text-5xl md:text-5xl pb-5 pt-5 text-[#26D7DE]'
                    style={{ fontFamily: 'var(--font-atyp)' }}
                > COMING SHORTLY </h1>

                <p className='py-5 font-thin text-[#DEE2F7]' style={{ fontFamily: 'var(--font-atyp)' }}>
                    Transforming physical and intellectual property into digital shares - from property and creative works
                    to agricultural holdings and beyond. <br />
                    Our platform enables seamless asset fractionalization for everyone.
                </p>

                <div className='relative py-5 my-5 border-l-2 border-white'
                    style={{ fontFamily: 'var(--font-atyp)' }}
                >
                    <div className='absolute inset-0 bg-gray-800 opacity-30'>
                    </div>
                    <div className='relative sm:px-2 px-4 py-2 flex justify-between w-full'>
                        <span className='justify-start md:pl-2 lg:pl-2 text-[#DEE2F7]'>
                            <span className='font-bold text-xl'>Digital Tokenization</span>
                            <span className='pl-4 text-xl' style={{ fontFamily: 'var(--font-manrope)' }}>
                                /'dɪdʒɪtəl toʊkənaɪ'zeɪʃən/
                            </span></span>
                        <span className='justify-end font-bold opacity-20 hidden md:flex lg:flex'> CAMBRIDGE DICTIONARY</span>
                    </div>
                    <p className='relative px-4 py-2 text-sm text-[#DEE2F7]'>
                        &quot;The process of converting rights to an asset into digital tokens that can be traded, sold, or<br />
                        converted into currency. Crypto tokens serve as digital certificates of ownership for various assets.&quot;
                    </p>
                    <p className='px-4 font-bold opacity-20 md:hidden lg:hidden'> CAMBRIDGE DICTIONARY</p>
                </div>
            </div>
            <div className="pt-5 -mx-5 md:mx-0 lg:mx-0">
                <WaitlistForm />
            </div>

        </div>
    )
}