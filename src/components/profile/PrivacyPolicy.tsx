interface ConfigInterface {
    id: number;
    title: string;
    description: string;
  }
  
  const configHeadline: ConfigInterface[] = [
    {
      id: 1,
      title: "Headline",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit.Nullam ultricies purus sed ipsum placerat, sed ullamcorpernibh dignissim. Sed nisi purus, elementum eget nibh ac,pellentesque sodales erat. Fusce et suscipit libero. Loremipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsumdolor sit amet, consectetur adipiscing elit. Nullam ultriciespurus sed ipsum placerat, sed ullamcorper nibh dignissim. Sednisi purus, elementum eget nibh ac, pellentesque sodales erat.Fusce et suscipit libero.",
    },
    {
      id: 2,
      title: "Headline",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit.Nullam ultricies purus sed ipsum placerat, sed ullamcorpernibh dignissim. Sed nisi purus, elementum eget nibh ac,pellentesque sodales erat. Fusce et suscipit libero. Loremipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsumdolor sit amet, consectetur adipiscing elit. Nullam ultriciespurus sed ipsum placerat, sed ullamcorper nibh dignissim. Sednisi purus, elementum eget nibh ac, pellentesque sodales erat.Fusce et suscipit libero.",
    },
    {
      id: 3,
      title: "Headline",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit.Nullam ultricies purus sed ipsum placerat, sed ullamcorpernibh dignissim. Sed nisi purus, elementum eget nibh ac,pellentesque sodales erat. Fusce et suscipit libero. Loremipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsumdolor sit amet, consectetur adipiscing elit. Nullam ultriciespurus sed ipsum placerat, sed ullamcorper nibh dignissim. Sednisi purus, elementum eget nibh ac, pellentesque sodales erat.Fusce et suscipit libero.",
    },
    {
      id: 4,
      title: "Headline",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit.Nullam ultricies purus sed ipsum placerat, sed ullamcorpernibh dignissim. Sed nisi purus, elementum eget nibh ac,pellentesque sodales erat. Fusce et suscipit libero. Loremipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsumdolor sit amet, consectetur adipiscing elit. Nullam ultriciespurus sed ipsum placerat, sed ullamcorper nibh dignissim. Sednisi purus, elementum eget nibh ac, pellentesque sodales erat.Fusce et suscipit libero.",
    },
  ];
  
  function PrivacyPolicy({clientSide = false}: {clientSide?: boolean}) {
    return (
      <>
        {/* Privacy policy component */}
        <div className="flex flex-col border w-full h-auto gap-6 py-10 px-[72px]">
          <div className="flex flex-col w-full gap-2">
            <span className={`w-full font-PenumbraSansStd h-2b ${clientSide ? 'text-[#01407E]' : 'text-[#AD0505]'} `}>
              Privacy Policy
            </span>
            <div className="border w-full text-[#D8DCE0]"></div>
          </div>
  
          <div className="flex w-full h-auto">
            <div className="flex flex-col w-full h-[270px] gap-2">
              {configHeadline.map((value) => (
                <div
                  className="flex flex-col w-full gap-[20px] rounded-[4px] border border-[#FFFFFF] bg-[#FFFFFF] pt-[24px] pr-[36px] pb-[28px] pl-[36px]"
                  key={value.id}
                >
                  <div className="flex flex-col w-full h-[36px] gap-[8px]">
                    <div className="flex flex-col w-full h-[28px] gap-[12px]">
                      <span className="w-full h-[28px] font-SeoulNamsan web-h-3">
                        {value.title}
                      </span>
                    </div>
                    <div className="w-full border"></div>
                  </div>
                  <div className="w-full h-auto columns-3 gap-5">
                    <span className="w-full h-[162px] font-seoul-namsan web-b-2">
                      {value.description}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </>
    );
  }
  
  export default PrivacyPolicy;
  