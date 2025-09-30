import NavSlider from '@/components/main/NavSlider'
import React from 'react'

// interface PageProps {
//   params: { category: string[] };
// }

const Page =  async({ params } : {params: Promise<{ [key: string]: string | string[] | undefined }> }) => {
    const {category} = await  params
  return (
    <div>
      <div className="border-[#D8DCE0] border-[1px] border-t-0">
        <NavSlider />
      </div>
      {/* {params?.category[0]} */}
      {category}
      {/* <h1>{params.category?.join(", ")}</h1> Convert array to string */}
      {/* <h1>{Array.isArray(params.category) ? params.category.join(", ") : params.category}</h1> */}

      hello Page
    </div>
  );
};

export default Page;
