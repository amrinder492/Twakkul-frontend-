const Question = async ({clientSide = false}: {clientSide?: boolean})=>{

    return (
      <div className="flex flex-col w-[936px] h-[168px] gap-[4px]">
        <div className="w-[936px] h-[46px] gap-[24px] rounded-[4px] border border-solid border-[#E6E6E6] bg-white pt-[8px] pr-[36px] pb-[8px] pl-[36px] flex">
          <span className="font-SeoulNamsan web-h-2">
            FAQs
          </span>
        </div>
        <div className="w-[936px] h-[46px] gap-[24px] rounded-[4px] border border-solid border-[#E6E6E6] bg-white pt-[8px] pr-[36px] pb-[8px] pl-[36px] flex">
          <span className="web-h-3 font-SeoulNamsan text-[#0A0A0A]">
            Twakkul
          </span>
        </div>
        <div className="w-[936px] h-[68px] flex justify-between rounded-[4px] bg-white border border-[#E6E6E6] pt-[24px] pr-[36px] pb-[20px] pl-[36px]">
          <span className={`web-h-2 font-SeoulNamsan  ${clientSide ? 'text-[#01407E]' : 'text-[#AD0505]'}`}>
            What is Twakkul?
          </span>
        </div>
        <div className="w-[936px] h-[264px] gap-[4px] rounded-[4px] border border-[#E6E6E6] bg-white pt-[24px] pr-[36px] pb-[24px] pl-[36px] flex">
          <span className="w-[864px] h-[216px] font-seoul-namsan font-normal text-[17px] leading-[27px] tracking-[-0.25%]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc bibendum
            dignissim faucibus. Integer congue imperdiet lobortis. Aenean in
            tellus in sapien efficitur iaculis. Nullam sagittis velit nec rhoncus
            vehicula. In auctor feugiat nisl vel vehicula. Proin interdum justo ut
            molestie vestibulum. Aenean ac nisi tempus, vulputate urna hendrerit,
            convallis ipsum. Vestibulum porta, ante ut sollicitudin finibus, lacus
            dui efficitur sapien, tempus vulputate ligula augue eu neque. Mauris
            iaculis porttitor orci ac rhoncus. Nunc sit amet aliquam sapien.
            Mauris vehicula sollicitudin felis id pretium. Maecenas molestie
            consectetur posuere. Aenean porttitor vulputate orci nec scelerisque.
            Suspendisse vitae libero aliquam, venenatis eros in, pellentesque
            elit. Morbi sit amet metus pharetra, varius risus sit amet, auctor
            purus.
          </span>
        </div>
      </div>
    );
  };
  
  export default Question;
  