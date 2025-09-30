import Link from "next/link";
import assets from '@/lib/assets'
import Image from "next/image";

const LandingPage = () => {
  return (
    <div className="h-full min-h-[100vh] w-full flex items-center justify-center text-[#FFE6E6] bg-[linear-gradient(106.78deg,#CE0606_0.53%,#AD0505_6.38%,#410101_47.3%)]">
      <div className="text-center flex flex-col gap-1 xl:gap-24 max-w-[1040px] w-full max-h-[363px] h-full mx-auto my -auto">

        <div className="">
        <div className=" max-h-[100px] max-w-[500px] h-full w-full mx-auto">
            <Image
            className="w-full h-full"
            src={assets.logo}
            alt="logo"
            />
        </div>
        <p className="mt-2 text-[28px] ok">Intelligent Real Estate Investing Driven by Data</p>
        </div>

        <div className="space-y-9">
        <button className="max-h-12 max-w-[180px] h-full w-full text-[18px] rounded-xl bg-[#6A0303] btn">Sign In</button>
        <p className="text-[19px]">
          Don’t have an account? <Link href="/signup" className="text-[#F6C676]">Sign Up for Free</Link>
        </p>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
