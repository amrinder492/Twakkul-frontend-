import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const OffPlanPropertyCard = ({ transactions = false, tag = 'PRESALE EOI', rounded = true}: { transactions?: boolean, tag?: string, rounded?: boolean }) => {
  return (
    <>
      {/* // cards  first one use this for map method*/}
      <div className={` min-w-[364px] w-full min-h-[472px] h-full bg-white pb-2 md:pb-4 flex-c gap-5 border-1p overflow-hidden max-w-[330px]  ${transactions && ' !max-h-[624px]'}  ${rounded ? 'rounded-lg': 'rounded-none'}  shadow-[0px_0px_18px_0px_#00000014]`}>

        <div className="relative">
          <div className="relative max-w-[364px] mx-auto aspect-[1.61/1] w-full h-[224px] ">
            <Image
              src='/temp-images/property1.jpeg'
              alt=''
              fill
              style={{ objectFit: 'cover' }}
            />
          </div>
          <div className={`absolute top-5 left-5 px-4 h-9 pt-2 bg-[#ffffff50] rounded-[18px] text-[12px] leading-[21px] tracking-[3%] text-00 text-center font-PenumbraSansStd  ${tag == 'Ready' && 'max-w-[80px]'}`}>
            {/* { !transactions ? <h3>PRESALE EOI</h3> : ''} */}
            {tag == 'PRESALE EOI' && <h3>PRESALE EOI</h3> }
            {tag == 'Selling' && <h3 className='link-1 text-00'>Selling</h3> }
            {tag == 'Ready' && <h3>Ready</h3> }
          </div>
        </div>

        {/* // Details Container  */}
        <div className="w-full h-full px-6 flex-c gap-1 md:gap-3 align-bottom max-md:text-[15px] web-b-2 text-00">

          <div className="w-full flex-c gap-5">
            <div className="w-full h-12 flex items-center gap-3">
              <img src="/temp-images/property1.jpeg" alt="logo" className='h-10 w-full max-w-16' />
              <div className="h-12 w-full ">
                <h4 className='web-h-2'>
                  Project Name
                </h4>
                <h5 className='md:text-[15px] text-[14px] leading-[23px] tracking-[0%] text-[#717375] -mt-1'>
                  Community, City, UAE
                </h5>
              </div>
            </div>

            <div className="w-full border-05p"></div>
          </div>

          {!transactions ? <div className='flex-c gap-3'><Link href={'/properties/details'} className="h-7 w-full flex justify-between items-center">
            <h4>Property Details and Information</h4>
            <img src="/icons/rightArrowGrey.svg" alt="rightArrow" className='h-3 w-[7px]' />
          </Link>

            <div className="w-full border-05p"></div>

            <Link href={''} className="h-7 w-full flex justify-between items-center">
              <h4>Inventory and Prices</h4>
              <img src="/icons/rightArrowGrey.svg" alt="rightArrow" className='h-3 w-[7px]' />
            </Link>

            <div className="w-full border-05p"></div>

            <Link href={''} className="h-7 w-full flex justify-between items-center pb-1">
              <h4>Payment Plans</h4>
              <img src="/icons/rightArrowGrey.svg" alt="rightArrow" className='h-3 w-[7px] ' />
            </Link>

            {/* <div className="w-full border-05p"></div> */}

            {/* <Link href={''} className="h-7 w-full flex justify-between items-center">
              <h4>Payment Plans</h4>
              <img src="/icons/rightArrowGrey.svg" alt="rightArrow" className='h-3 w-[7px] ' />
            </Link>  */}

            </div> : <>

            <Link href={'/transactions/sold-units'} className="h-7 w-full flex justify-between items-center">
              <h4 className='web-b-3 text-0a w-[107px]'>Units Sold</h4>
              <h4 className='web-b-3 text-0a'>00</h4>
              <div className="flex items-center gap-[6px]">
                <h4 className='web-b-3'>AED</h4>
                <h4 className='web-b-3 text-0a'>999,349,000</h4>
              <img src="/icons/rightArrowGrey.svg" alt="rightArrow" className='h-3 w-[7px] ' />
              </div>
            </Link>

            <div className="w-full border-05p"></div>

            <Link href={'/transactions/reserved-units'} className="h-7 w-full flex justify-between items-center">
              <h4 className='web-b-3 text-0a w-[107px]'>Units Reserved</h4>
              <h4 className='web-b-3 text-0a'>00</h4>
              <div className="flex items-center gap-[6px]">
                <h4 className='web-b-3'>AED</h4>
                <h4 className='web-b-3 text-0a'>999,349,000</h4>
              <img src="/icons/rightArrowGrey.svg" alt="rightArrow" className='h-3 w-[7px] ' />
              </div>
            </Link>

            <div className="w-full border-05p"></div>

            <Link href={'/transactions/available-units'} className="h-7 w-full flex justify-between items-center">
              <h4 className='web-b-3 text-0a w-[107px]'>Units Available</h4>
              <h4 className='web-b-3 text-0a'>00</h4>
              <div className="flex items-center gap-[6px]">
                <h4 className='web-b-3'>AED</h4>
                <h4 className='web-b-3 text-0a'>999,349,000</h4>
              <img src="/icons/rightArrowGrey.svg" alt="rightArrow" className='h-3 w-[7px] ' />
              </div>
            </Link>

            <div className="w-full border-05p"></div>

            <Link href={''} className="h-7 w-full flex justify-between items-center gap-3">
              <div className="flex justify-between w-[46%]">
              <h4 className='web-h-3 text-0a w-[107px]'>Total</h4>
              <h4 className='web-h-3 text-0a'>00</h4>
              </div>
              <div className="flex items-center gap-[6px]">
                <h4 className='web-b-2'>AED</h4>
                <h4 className='web-h-3 text-0a'>999,349,000</h4>
              <img src="/icons/rightArrowGrey.svg" alt="rightArrow" className='h-3 w-[7px] ' />
              </div>
            </Link>

          </>}

        </div>
      </div>
    </>
  )
}

export default OffPlanPropertyCard
