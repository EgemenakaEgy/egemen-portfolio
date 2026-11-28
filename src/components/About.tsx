"use client";

import { useInView } from "@/hooks/useInView";
import type { RefObject } from "react";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { revealStyle } from "@/lib/motion";

export default function About() {
  const { ref, inView } = useInView();

  return (
    <section
      id="about"
      ref={ref as RefObject<HTMLElement>}
      className="py-20 sm:py-24 md:py-28 lg:py-36 bg-white border-t border-slate-100 scroll-mt-[88px]"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-[200px_1fr] gap-10 lg:gap-24 items-start">

          {/* Left — section label */}
          <SectionEyebrow label="Über mich" style={revealStyle(inView)} />

          {/* Right — content */}
          <div className="transition-all duration-700 min-w-0" style={revealStyle(inView, 150)}>
            <h2 className="text-[32px] sm:text-[38px] lg:text-[42px] font-bold text-slate-900 leading-[1.1] tracking-[-0.025em] mb-8 text-balance">
              Technik verstehen.{" "}
              <span className="text-slate-500 font-normal">
                Wirtschaftlich denken.
              </span>
            </h2>

            <div className="space-y-5 max-w-2xl">
              <p className="text-[16.5px] text-slate-600 leading-[1.8] text-pretty">
                Als staatlich geprüfter kaufmännischer Assistent mit der
                Fachrichtung Informationsverarbeitung bringe ich ein solides
                kaufmännisches Fundament mit. Heute studiere ich Digital Media
                Systems (B.{"\u00A0"}Sc.) an der Technischen Hochschule Mittelhessen
                (THM) in Gießen und plane, mich im weiteren Studienverlauf auf
                Management zu spezialisieren.
              </p>
              <p className="text-[16.5px] text-slate-600 leading-[1.8] text-pretty">
                Meine technische Praxis stammt vor allem aus meinem eigenen
                IT-Dienstleister{" "}
                <span className="whitespace-nowrap">Demir-IT</span> (2016–2023): Webseiten entwickeln und
                betreuen, IT-Support leisten sowie Kundenprojekte organisieren
                und koordinieren. Bei der TransMIT GmbH habe ich zudem die
                Projektwebseite am Universitätsklinikum Gießen und Marburg
                weiterentwickelt.
              </p>
              <p className="text-[16.5px] text-slate-600 leading-[1.8] text-pretty">
                Organisatorische Erfahrung bringe ich aus meiner Tätigkeit als
                Tutor für Betriebswirtschaftslehre an der THM, aus dem Verkauf
                und Kundenservice beim AStA sowie aus meiner Zeit als
                Eventmanagement-Leiter der Fachschaft MNI mit, in der ich
                studentische Veranstaltungen geplant und Teams koordiniert habe.
              </p>
              <p className="text-[16.5px] text-slate-600 leading-[1.8] text-pretty">
                Beruflich möchte ich an der Schnittstelle von IT, Wirtschaft und
                Management arbeiten – etwa im (IT-)Projektmanagement, im
                Business Development oder in der Digitalisierung von Prozessen.
                Ich arbeite selbstständig, strukturiert und lösungsorientiert
                und suche hauptsächlich Werkstudenten- und Teilzeitstellen in
                Gießen und Frankfurt am Main.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
