import React from 'react'

const Page = () => {

    const temp = [
        { title:'Expression Of Interest EOI', text:['EOI Form', 'EOI Fee Invoice', 'EOI Fee Receipt']},
        { title:'Reservation', text:['Reservation Form', 'Reservation Fee Invoice', 'Reservation Fee Receipt']},
        { title:'Sales and Purchase Agreement', text:['SPA', 'Deposit Invoice', 'Deposit Receipt']},
        { title:'Oqood', text:['Oqood Fee Invoice', 'Oqood Fee Receipt']},
        { title:'Payment Plans', text:['Payment Invoice', 'Payment Receipt']},
        { title:'Handover', text:['Handover and Inspection Request', 'Final Payment Invoice', 'Final Payment Receipt','Snagging Form', 'Snagging Complete']},
        { title:'Title Deed', text:['Title Deed Fee Invoice', 'Title Deed Fee Receipt']},
        { title:'NOCs', text:['NOC to Sell Property', 'NOC to Register Property with DLD']},
    ]
    return (
        <div className="bg-[#F4F3EF] w-full border-1p px-5 sm:px-10 lg:px-[72px] py-4 sm:py-8 lg:py-12 lg:pt-10 flex-c gap-6 ">
            <div className="flex-c w-full h-fit gap-2 ">
                <span className="h-2b text-[#01407E]">Templates</span>
                <div className="border-05p w-full"></div>
            </div>

            <div className="w-full flex-c gap-2">

                {temp.map((e, i) =>{
                    return <div key={i} className="w-full flex-c gap-5 bg-white px-9 py-6 rounded-[4px] border-1p-e6" >
                    <h4 className='web-h-2 text-00 '>{e.title}</h4>
                    {e.text.map((e, i) => {
                        return <div key={i} className="flex flex-col w-full justify-between h-[31px] ">
                        <div className="h-[27px] w-full flex justify-between cursor-pointer">
                            <span className="web-b-2 text-0a">{e}</span>
                            <img
                                src="/icons/edit.svg"
                                alt="edit"
                                className="h-[24px] w-[24px] "
                            />
                        </div>
                        <div className="w-full border-05p"></div>
                    </div>
                    })}
                </div>
                })}

            </div>

            <button className='w-full h-12 rounded-lg p-1 bg-main-blue text-center shadow-[0px_4px_8px_0px_#0000001F] h-2b  text-[#FFE6E6] !font-PenumbraSansStd'>
               Save
            </button>

        </div>
    )
}

export default Page
