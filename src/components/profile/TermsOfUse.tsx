interface ConfigInterface {
    id: number;
    title: string;
    description: string;
  }
  
  const configHeading: ConfigInterface[] = [
    {
      id: 1,
      title: "Heading",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam ultricies purus sed ipsum placerat, sed ullamcorper nibh dignissim. Sed nisi purus, elementum eget nibh ac.",
    },
    {
      id: 2,
      title: "Heading",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam ultricies purus sed ipsum placerat, sed ullamcorper nibh dignissim. Sed nisi purus, elementum eget nibh ac, pellentesque sodales erat. Fusce et suscipit libero. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam ultricies purus sed ipsum placerat, sed ullamcorper nibh dignissim. Sed nisi purus, elementum eget nibh ac, pellentesque sodales erat. Fusce et suscipit libero.  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam ultricies purus sed ipsum placerat, sed ullamcorper nibh dignissim. Sed nisi purus, elementum eget nibh ac, pellentesque sodales erat. Fusce et suscipit libero. ",
    },
    {
      id: 3,
      title: "Heading",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam ultricies purus sed ipsum placerat, sed ullamcorper nibh dignissim. Sed nisi purus, elementum eget nibh ac, pellentesque sodales erat. Fusce et suscipit libero. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam ultricies purus sed ipsum placerat, sed ullamcorper nibh dignissim. Sed nisi purus, elementum eget nibh ac, pellentesque sodales erat. Fusce et suscipit libero.  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam ultricies purus sed ipsum placerat, sed ullamcorper nibh dignissim. Sed nisi purus, elementum eget nibh ac, pellentesque sodales erat. Fusce et suscipit libero. ",
    },
    {
      id: 4,
      title: "Heading",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam ultricies purus sed ipsum placerat, sed ullamcorper nibh dignissim. Sed nisi purus, elementum eget nibh ac.",
    },
    {
      id: 5,
      title: "Heading",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam ultricies purus sed ipsum placerat, sed ullamcorper nibh dignissim. Sed nisi purus, elementum eget nibh ac, pellentesque sodales erat. Fusce et suscipit libero. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam ultricies purus sed ipsum placerat, sed ullamcorper nibh dignissim. Sed nisi purus, elementum eget nibh ac, pellentesque sodales erat. Fusce et suscipit libero.  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam ultricies purus sed ipsum placerat, sed ullamcorper nibh dignissim. Sed nisi purus, elementum eget nibh ac, pellentesque sodales erat. Fusce et suscipit libero. ",
    },
  ];
  
  function TermsOfUse({clientSide = false}: {clientSide?: boolean}) {
    return (
      <>
        {/* Terms of use component */}
        <div className="flex flex-col border w-full h-auto gap-6 py-10 px-[72px]">
          <div className="flex flex-col w-full gap-2">
            <span className={`font-PenumbraSansStd h-2b  ${clientSide ? 'text-[#01407E]' : 'text-[#AD0505]'}`}>
              Terms Of Use
            </span>
            <div className="border w-full text-[#D8DCE0]"></div>
          </div>
          <div className="flex flex-col w-full h-auto gap-2">
            {configHeading.map((value) => (
              <div
                className="flex w-full h-auto gap-[8px] bg-white"
                key={value.id}
              >
                <div className="flex flex-col w-full h-auto gap-[20px] border pt-[24px] pr-[36px] pb-[28px] pl-[36px] rounded-[4px]">
                  <div className="w-full flex flex-col gap-[8px]">
                      <span className="w-full font-SeoulNamsan web-h-3">
                        {value.title}
                      </span>
                    <div className="w-full border border-[#D8DCE0]"></div>
                  </div>
                  <div className="w-full h-auto columns-3 gap-5">
                    <span className="font-SeoulNamsan web-b-2">
                      {value.description}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </>
    );
  }
  
  export default TermsOfUse;
  