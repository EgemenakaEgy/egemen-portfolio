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
                Lösungen liefern.
              </span>
            </h2>

            <div className="space-y-5 max-w-2xl">
              <p className="text-[16.5px] text-slate-600 leading-[1.8] text-pretty">
                Als staatlich geprüfter kaufmännischer Assistent mit der
                Fachrichtung Informationsverarbeitung und Student im
                Studiengang Digital Media Systems (B. Sc.) an der Technischen
                Hochschule Mittelhessen (THM) in Gießen – mit Vertiefung
                Management – verbinde ich kaufmännische Kenntnisse mit
                mehrjähriger praktischer Erfahrung im IT-Bereich.
              </p>
              <p className="text-[16.5px] text-slate-600 leading-[1.8] text-pretty">
                Von 2016 bis 2023 habe ich mit Demir-IT eigene
                IT-Dienstleistungen angeboten: Webseiten entwickelt und
                betreut, IT-Support geleistet und Kundenprojekte koordiniert.
                Bei der TransMIT GmbH habe ich die Projektwebseite am
                Universitätsklinikum Gießen und Marburg weiterentwickelt.
                Heute bin ich Tutor für Betriebswirtschaftslehre an der THM und
                arbeite im Verkauf und Kundenservice beim AStA.
              </p>
              <p className="text-[16.5px] text-slate-600 leading-[1.8] text-pretty">
                Ich arbeite selbstständig, strukturiert und lösungsorientiert –
                am liebsten dort, wo Technik, Organisation und Kommunikation
                zusammenkommen. Aktuell suche ich eine Werkstudentenstelle in
                Webentwicklung, IT-Support oder IT-Administration — verfügbar
                in Gießen und Frankfurt am Main.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
