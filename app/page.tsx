import Waitlist from "@/components/waitlist";
import Timeline from "@/components/timeline";
import PageLayout2 from "@/components/PageLayout2";

export default function Home() {
  return (
    <PageLayout2>
      <div className="md:px-20 lg:px-20 px-5 w-full h-full pb-[15rem] pt-[5rem] overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: "url('/Hexagon.png')",
            backgroundRepeat: "repeat",
            backgroundSize: "auto max(100vh,1000px)",
            backgroundAttachment: "fixed",
          }}
        ></div>
        <div
          className="absolute left-0 right-0 -top-[30%] -bottom-[20%] -z-[10]"
          style={{
            backgroundImage: `
        url('/gradient.png')`,
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        ></div>
        <div className="w-full md:flex md:justify-between relative z-10">
          <div id="waitlist" className="md:w-[54%] lg:w-[54%] md:justify-start">
            <Waitlist />
          </div>
          <div id="timeline" className="md:w-[44%] lg:w-[44%] md:justify-end">
            <Timeline />
          </div>
        </div>
      </div>
    </PageLayout2>
  );
}
