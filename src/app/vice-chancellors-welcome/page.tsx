import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import VcTabs from "@/components/VcTabs";

export const metadata: Metadata = {
  alternates: { canonical: "/vice-chancellors-welcome" },
  title: "Vice Chancellor's Welcome Message",
  description:
    "A welcome message from the Vice-Chancellor of Nile University of Nigeria.",
};

const messageParagraphs = [
  "As Vice-Chancellor, I am determined to build on our well-established position as a top university in Africa.",
  "We have developed close links with businesses and the public service. Our focus and emphasis on employability and transferable skills means our graduates gain good jobs quickly after graduating. Joining forces with employers, businesses, and research organisations, we give them access to the kind of people they are looking for: people like you.",
  "Your future starts here. Enjoy this new and exciting chapter of your life, get involved with your studies, the wider student experiences such as sports and clubs, and the wider community so that you not only develop your subject knowledge but also prepare yourself for wherever your career takes you. Be open to new experiences and learning and in a world where nothing stays the same, be prepared to change, evolve, succeed, and have confidence in your ability to make a difference.",
];

const philosophy = [
  "Nile University educates people to be the best they can be. Our Undergraduate and Postgraduate students study practical courses that prepare them for the world of work.",
  "Our Postgraduate students accelerate their careers and earning power. We provide highly rated postgraduate education in a stimulating, respectful, and safe setting.",
  "Our strong business links give our students the highest record for graduate employment.",
];

function ViceChancellorWelcome() {
  const tabs = [
    {
      label: "The Message",
      content: (
        <div className="space-y-6 text-[18px] leading-[30px] text-[#333435]">
          {messageParagraphs.map((para) => (
            <p key={para.slice(0, 24)}>{para}</p>
          ))}
          <p className="text-[18px] font-semibold italic text-navy">
            Prof. Dilli Dogo
          </p>
        </div>
      ),
    },
    {
      label: "Our Philosophy",
      content: (
        <div className="space-y-6 text-[18px] leading-[30px] text-[#333435]">
          {philosophy.map((para) => (
            <p key={para.slice(0, 24)}>{para}</p>
          ))}
        </div>
      ),
    },
    {
      label: "Mission & Vision",
      content: (
        <div className="grid gap-10 md:grid-cols-2 md:gap-14">
          <div>
            <h3 className="text-[22px] font-bold text-navy">
              Mission Statement
            </h3>
            <p className="mt-3 text-[18px] leading-[30px] text-[#333435]">
              We educate through action, empowering visionary problem-solvers to
              create a prosperous Africa.
            </p>
          </div>
          <div>
            <h3 className="text-[22px] font-bold text-navy">
              Vision Statement
            </h3>
            <p className="mt-3 text-[18px] leading-[30px] text-[#333435]">
              To forge bold, visionary leaders who will transform Africa.
            </p>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div>
      {/* Hero banner */}
      <div className="relative flex min-h-[380px] items-center overflow-hidden bg-navy py-16 md:min-h-[460px]">
        <Image
          src="/VCs-welcome-message.avif"
          alt=""
          fill
          sizes="100vw"
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-navy/75" />
        <div className="relative mx-auto w-full max-w-[1456px] px-6 md:px-10">
          <Reveal>
            <h1 className="text-[40px] font-extrabold leading-[44px] text-white md:text-[55px] md:leading-[60px]">
              Vice Chancellor&apos;s Welcome Message
            </h1>
          </Reveal>
        </div>
      </div>

      <div className="mx-auto max-w-[1456px] px-6 md:px-10">
        {/* Photo beside a bold uppercase welcome (javax.novaworks.net about-page style) */}
        <section className="grid items-center gap-10 py-14 md:py-16 lg:grid-cols-[minmax(0,53fr)_minmax(0,47fr)] lg:gap-16">
          <Reveal>
            <div className="relative aspect-[3/2] overflow-hidden bg-sand">
              <Image
                src="/VCs-welcome-message.avif"
                alt="Prof. Dilli Dogo, Vice-Chancellor of Nile University of Nigeria, in his office"
                fill
                sizes="(min-width: 1024px) 53vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div>
              <h2 className="text-[34px] font-black uppercase leading-[1.08] text-navy md:text-[46px]">
                Welcome from the Vice-Chancellor
              </h2>
              <p className="mt-6 text-[18px] leading-[30px] text-[#333435]">
                I am proud to lead this University as the Vice-Chancellor. Here,
                you are part of a supportive, respectful, and safe community
                that will always strive to go further and help you achieve more.
              </p>
              <p className="mt-6 text-[17px] font-bold tracking-[0.02em] text-navy">
                Prof. Dilli Dogo (FNAMed, DFMC)
                <span className="mt-1 block text-[14px] font-medium tracking-normal text-gray-500">
                  Vice-Chancellor
                </span>
              </p>
              <Link
                href="/principal-officers"
                className="mt-8 inline-flex h-[60px] items-center border-l-[6px] border-gold bg-navy px-10 text-[15px] font-bold uppercase tracking-[0.08em] text-white transition-colors duration-300 hover:bg-navy-light"
              >
                Meet our leadership
              </Link>
            </div>
          </Reveal>
        </section>

        {/* Story / philosophy / mission tabs */}
        <section className="pb-20 pt-6 md:pb-24 md:pt-10">
          <Reveal>
            <VcTabs tabs={tabs} />
          </Reveal>
        </section>
      </div>
    </div>
  );
}

export default ViceChancellorWelcome;
