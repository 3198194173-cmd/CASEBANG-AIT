"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { LottieRefCurrentProps } from "lottie-react";
import Link from "next/link";
import { useLayoutEffect, useRef } from "react";

import homeDropAnimation from "../../../public/huyml/Images/Animate/HomeDrop.json";
import homeLoopAnimation from "../../../public/huyml/Images/Animate/HomeLoop.json";
import "@/styles/huyml.css";
import { CasebangHeroLogo } from "./casebang-hero-logo";
import { HuymlLottie } from "./huyml-lottie";
import { splitMenuLabel } from "./split-text";

gsap.registerPlugin(ScrollTrigger);

const BRAND_REVEAL_DURATION = 1.55;
const BRAND_REVEAL_STAGGER = 0.58;
const AIT_DROP_DURATION = 1.45;
const FOOTER_MOVE_DURATION = 1.15;

const MENU_ITEMS = [
  { number: "01", label: "工具", href: "/AI/", menu: "tools" },
  { number: "02", label: "公告", href: "#announcements", menu: "announcements" },
  { number: "03", label: "状态", href: "#status", menu: "status" },
  { number: "04", label: "关于", href: "#about", menu: "about" },
] as const;

const COPY = {
  personLeft:
    "CASE BANG AIT 是内部 AI 工具门户，聚合 TK 素材分析等模块，从一处进入各业务系统。",
  personRight: "首期已上线 TK GMV 素材分析；更多工具将陆续接入本入口。",
  footerLine1: "CASE 为壳，BANG 为底，饰外，琢内。",
  footerLine2: "CASE BANG · AIT始于此。",
  copyright: "©2026",
  mobileCreditTitle: "说明",
  mobileCredits: [
    { label: "门户", value: "Casebang Portal" },
    { label: "核心工具", value: "TK 素材分析 /AI/" },
    { label: "平台", value: "casebang.tech" },
    { label: "状态", value: "运行中" },
  ],
} as const;

function SideMenuLink({
  number,
  label,
  href,
}: {
  number: string;
  label: string;
  href: string;
}) {
  return (
    <li className="menu__item menu-hover">
      <Link href={href} className="menu__link">
        <p className="menu__number">{number}</p>
        <span className="menu__link-span">{splitMenuLabel(label)}</span>
        <span className="menu__link-span menu__link-clone">{splitMenuLabel(label)}</span>
      </Link>
    </li>
  );
}

function MobileMenuLink({
  number,
  label,
  href,
  firstLetter,
}: {
  number: string;
  label: string;
  href: string;
  firstLetter: string;
}) {
  const rest = label.slice(1);
  return (
    <li className="menuMobile-item menu-hover">
      <Link href={href} className="menuMobile-link menu__link">
        <span className="menuMobile-link__wrap">
          <span className="menuMobile-link__number">{number}</span>
          <span className="menuMobile-link__animate">
            <span className="font-Harmond">{firstLetter}</span>
            {rest}
          </span>
        </span>
      </Link>
    </li>
  );
}

export function HuymlHomePage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const loaderLottieRef = useRef<LottieRefCurrentProps>(null);
  const dropLottieRef = useRef<LottieRefCurrentProps>(null);
  const homeLottieRef = useRef<LottieRefCurrentProps>(null);
  const centerLottieRef = useRef<LottieRefCurrentProps>(null);
  const menuTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const finishIntroRef = useRef<() => void>(() => {});
  const introFinishedRef = useRef(false);

  useLayoutEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const prevHtmlFont = html.style.fontSize;
    const prevHtmlVisibility = html.style.visibility;
    const prevBodyClass = body.className;
    const prevBodyVisibility = body.style.visibility;

    html.style.fontSize = "62.5%";
    html.style.visibility = "visible";
    body.style.visibility = "visible";
    body.className = "ol ol-mobile";

    return () => {
      html.style.fontSize = prevHtmlFont;
      html.style.visibility = prevHtmlVisibility;
      body.style.visibility = prevBodyVisibility;
      body.className = prevBodyClass;
      document.documentElement.classList.remove("disable-scroll", "hide-cursor");
    };
  }, []);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      gsap.config({ nullTargetWarn: false });
      gsap.set(document.documentElement, { visibility: "visible" });
      gsap.set(document.body, { visibility: "visible" });

      const q = gsap.utils.selector(root);
      const brandChars = q<HTMLElement>(".casebang-logo-primary .char");

      gsap.set(q("#lottie-drop, #lottie-home, #lottie-loader"), { opacity: 0 });
      gsap.set(q(".casebang-logo-ait"), { autoAlpha: 0, x: 0, y: 0, scale: 1 });
      gsap.set(q(".footer-clone"), { autoAlpha: 0 });
      gsap.set(brandChars, { yPercent: 110 });

      let aitDropped = false;
      let footerAnimated = false;

      const animateFooterTaglines = () => {
        if (footerAnimated) return;

        const footer = root.querySelector<HTMLElement>(".footer-clone");
        const line1 = root.querySelector<HTMLElement>(
          ".footer-clone .footer-content:nth-child(1)",
        );
        const line2 = root.querySelector<HTMLElement>(
          ".footer-clone .footer-content:nth-child(2)",
        );
        if (!footer || !line1 || !line2) return;

        footerAnimated = true;
        footer.classList.add("is-visible");
        gsap.set(footer, { autoAlpha: 1, visibility: "visible" });
        gsap.set([line1, line2], { x: 0, y: 0, clearProps: "transform" });

        const line1Rect = line1.getBoundingClientRect();
        const line2Rect = line2.getBoundingClientRect();
        const line1CenterX = line1Rect.left + line1Rect.width / 2;
        const line1CenterY = line1Rect.top + line1Rect.height / 2;
        const line2CenterX = line2Rect.left + line2Rect.width / 2;
        const line2CenterY = line2Rect.top + line2Rect.height / 2;

        const edgePadding = 32;
        const startY = window.innerHeight - edgePadding - line1Rect.height / 2;
        const start1X = edgePadding + line1Rect.width / 2;
        const start2X = window.innerWidth - edgePadding - line2Rect.width / 2;

        const x1Start = start1X - line1CenterX;
        const y1Start = startY - line1CenterY;
        const x2Start = start2X - line2CenterX;
        const y2Start = startY - line2CenterY;

        const finishLines = () => {
          gsap.set([line1, line2], { clearProps: "transform,opacity" });
        };

        gsap.set(line1, { x: x1Start, y: y1Start, autoAlpha: 0 });
        gsap.set(line2, { x: x2Start, y: y2Start, autoAlpha: 0 });

        const footerMoveTl = gsap.timeline({ onComplete: finishLines });
        footerMoveTl.to(line1, {
          x: 0,
          y: 0,
          autoAlpha: 1,
          duration: FOOTER_MOVE_DURATION,
          ease: "power2.inOut",
        });
        footerMoveTl.to(
          line2,
          {
            x: 0,
            y: 0,
            autoAlpha: 1,
            duration: FOOTER_MOVE_DURATION,
            ease: "power2.inOut",
          },
          "<",
        );
      };

      const animateAitDrop = () => {
        if (aitDropped) return;

        const origin = root.querySelector<HTMLElement>(".casebang-eb-drop-origin");
        const ait = root.querySelector<HTMLElement>(".casebang-logo-ait");
        if (!ait) return;

        aitDropped = true;
        gsap.set(ait, { autoAlpha: 0, x: 0, y: 0, scale: 1 });

        if (!origin) {
          gsap.to(ait, {
            autoAlpha: 1,
            duration: AIT_DROP_DURATION,
            ease: "power2.inOut",
            onComplete: () => {
              gsap.set(ait, { clearProps: "transform,opacity,visibility" });
              ait.classList.add("is-visible");
            },
          });
          return;
        }

        const originRect = origin.getBoundingClientRect();
        const aitRect = ait.getBoundingClientRect();
        const dx = originRect.left + originRect.width / 2 - (aitRect.left + aitRect.width / 2);
        const dy = originRect.top + originRect.height / 2 - (aitRect.top + aitRect.height / 2);

        gsap.fromTo(
          ait,
          { x: dx, y: dy, scale: 0.94, autoAlpha: 0 },
          {
            x: 0,
            y: 0,
            scale: 1,
            autoAlpha: 1,
            duration: AIT_DROP_DURATION,
            ease: "power2.inOut",
            onComplete: () => {
              gsap.set(ait, { clearProps: "transform,opacity,visibility" });
              ait.classList.add("is-visible");
            },
          },
        );
      };

      const addBrandReveal = (tl: gsap.core.Timeline, position: string) => {
        tl.to(
          brandChars,
          {
            yPercent: 0,
            duration: BRAND_REVEAL_DURATION,
            stagger: { amount: BRAND_REVEAL_STAGGER, from: "center" },
            ease: "power1.inOut",
          },
          position,
        ).add(animateAitDrop, `-=${BRAND_REVEAL_STAGGER * 0.45}`);
      };

      const finishIntro = () => {
        if (introFinishedRef.current) return;
        introFinishedRef.current = true;

        fallbackTimer.kill();

        homeLottieRef.current?.stop();
        dropLottieRef.current?.stop();
        loaderLottieRef.current?.stop();

        gsap.set(q("#lottie-home, #lottie-drop, #lottie-loader"), {
          autoAlpha: 0,
          opacity: 0,
        });

        gsap.set(q("#lottie-home__clone"), { autoAlpha: 1, visibility: "visible" });
        animateFooterTaglines();

        const clone = centerLottieRef.current;
        if (clone?.animationLoaded) {
          clone.goToAndPlay(0, true);
        } else {
          clone?.play();
        }

        gsap.to(q(".preloader"), {
          autoAlpha: 0,
          duration: 0.35,
          ease: "power2.out",
          onComplete: () => {
            gsap.set(q(".preloader"), { zIndex: -9999, pointerEvents: "none" });
          },
        });
      };

      const revealFallback = () => {
        gsap.set(q("header, .menu-home, .person-col2"), {
          opacity: 1,
          yPercent: 0,
          clearProps: "transform",
        });
        gsap.set(brandChars, { yPercent: 0, clearProps: "transform" });
        animateAitDrop();
        animateFooterTaglines();
        finishIntro();
      };

      finishIntroRef.current = finishIntro;

      const playLoader = () => {
        if (loaderLottieRef.current?.animationLoaded) {
          loaderLottieRef.current.play();
        }
      };

      const runPreloader = () => {
        ScrollTrigger.matchMedia({
        "(min-width: 769px)": () => {
          window.setTimeout(playLoader, 2800);
          const preloaderTl = gsap.timeline({
            defaults: { duration: 1.2, ease: "expo.inOut" },
          });

          document.documentElement.classList.add("hide-cursor");
          preloaderTl.set(q(".preloader"), { autoAlpha: 1 });
          preloaderTl
            .set(q(".preloader .footer"), { left: "50%", bottom: "50%" })
            .from(q(".preloader .footer"), { opacity: 0 })
            .to(q(".preloader .footer"), { width: "100%" }, "+=1.05")
            .to(q("#lottie-loader"), { opacity: 1 }, "-=1")
            .to(q(".preloader .footer"), { bottom: "4rem" }, "+=4")
            .to(q(".preloader .footer"), { width: "auto" }, "-=0.25");

          addBrandReveal(preloaderTl, "-=1.05");

          preloaderTl
            .from(q(".person-col2"), { opacity: 0, duration: 1 }, "-=1")
            .from(q(".menu-home"), { yPercent: 100, duration: 1 }, "-=0.8")
            .from(q("header"), { opacity: 0, duration: 1 }, "-=1")
            .eventCallback("onComplete", () => {
              document.documentElement.classList.remove("hide-cursor");
            });
        },
        "(max-width: 768px)": () => {
          window.setTimeout(playLoader, 2000);
          const preloaderTl = gsap.timeline({
            defaults: { duration: 1.2, ease: "expo.inOut" },
          });

          preloaderTl.set(q(".preloader"), { autoAlpha: 1 });
          preloaderTl
            .set(q(".preloader .footer"), { left: "50%", bottom: "50%" })
            .from(q(".preloader .footer"), { opacity: 0 })
            .to(q(".preloader .footer"), { bottom: "1.6rem" }, "+=1")
            .to(q("#lottie-loader"), { opacity: 1 }, "-=1");

          addBrandReveal(preloaderTl, "+=4");

          preloaderTl
            .from(q(".person-col2"), { opacity: 0, duration: 1 }, "-=0.8")
            .from(q(".menu-home"), { yPercent: 100, duration: 1 }, "-=0.6")
            .from(q("header"), { opacity: 0, duration: 1 }, "-=1.4");
        },
        });
      };

      const waitForLottie = (attempts = 0) => {
        if (loaderLottieRef.current?.animationLoaded || attempts > 80) {
          runPreloader();
          return;
        }
        window.setTimeout(() => waitForLottie(attempts + 1), 50);
      };

      waitForLottie();
      let fallbackTimer = gsap.delayedCall(10, revealFallback);

      const menuBtn = root.querySelector(".nav-burger__btn");
      const child1 = root.querySelector(".nav-burger__line:nth-child(1)");
      const child2 = root.querySelector(".nav-burger__line:nth-child(2)");

      if (menuBtn && child1 && child2) {
        const tl = gsap.timeline({ paused: true, reversed: true });
        tl.to(child1, { y: 4, rotate: 45 }, "start");
        tl.to(child2, { y: -4, rotate: -45 }, "start");
        tl.to(q(".menuMobile"), { autoAlpha: 1 }, "start");
        tl.from(
          [q(".menuMobile-col1"), q(".menuMobile-footer")],
          { opacity: 0, stagger: { amount: 0.15 }, ease: "power1.inOut" },
        );
        tl.from(
          q(".menuMobile-link__number"),
          { duration: 0.4, opacity: 0, stagger: { amount: 0.15 }, ease: "power1.inOut" },
          "-=0.4",
        );
        tl.from(
          q(".menuMobile-link__animate"),
          { yPercent: 100, duration: 0.8, stagger: { amount: 0.15 }, ease: "power1.inOut" },
          "-=0.6",
        );

        menuTimelineRef.current = tl;

        const toggleMenu = () => {
          document.documentElement.classList.toggle("disable-scroll");
          if (tl.reversed()) tl.play();
          else tl.reverse();
        };

        menuBtn.addEventListener("click", toggleMenu);
        root.querySelectorAll(".menuMobile-link__animate").forEach((link) => {
          link.addEventListener("click", () => {
            document.documentElement.classList.remove("disable-scroll");
            if (!tl.reversed()) tl.reverse();
          });
        });
      }

      return () => {
        fallbackTimer.kill();
        loaderLottieRef.current?.stop();
        dropLottieRef.current?.stop();
        homeLottieRef.current?.stop();
        centerLottieRef.current?.stop();
      };
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef}>
      <header>
        <nav className="nav container">
          <div className="nav-burger hide-on-desktop">
            <button type="button" className="nav-burger__btn" aria-label="打开菜单">
              <span className="nav-burger__line nav-burger__about" />
              <span className="nav-burger__line nav-burger__about" />
            </button>
          </div>
        </nav>
      </header>

      <div className="container menu menu__abs hide-on-mobile">
        <div className="menu__wrap">
          <ul className="menu__inner menu-home">
            {MENU_ITEMS.map((item) => (
              <SideMenuLink
                key={item.menu}
                number={item.number}
                label={item.label}
                href={item.href}
              />
            ))}
            <li className="menu__item">
              <span className="menu__link">{COPY.copyright}</span>
            </li>
          </ul>
        </div>
      </div>

      <div data-scroll-container className="home-prefix">
        <main data-barba-namespace="home">
          <div data-scroll-section>
            <div className="container">
              <div className="wrapper">
                <section className="hello">
                  <div className="hello-wrap">
                    <div className="hello-flex">
                      <h1 className="hello-title hello-title--casebang">
                        <CasebangHeroLogo className="casebang-logo-hero" />
                      </h1>
                    </div>
                  </div>
                </section>

                <section className="person">
                  <div className="person-wrap">
                    <div className="person-col2">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src="/huyml/Images/Shapes.svg" alt="" className="person-circle" />
                      <div className="person-text">{COPY.personLeft}</div>
                    </div>
                    <div className="person-center">
                      <div className="person-col4">
                        <div id="lottie-home__clone">
                          <HuymlLottie
                            ref={centerLottieRef}
                            animationData={homeLoopAnimation}
                            loop
                            autoplay={false}
                          />
                        </div>
                      </div>
                      <footer className="footer-clone">
                        <div className="footer-clone__inner">
                          <div className="footer-flex">
                            <p className="footer-content">{COPY.footerLine1}</p>
                            <p className="footer-content">{COPY.footerLine2}</p>
                          </div>
                        </div>
                      </footer>
                    </div>
                    <div className="person-col2">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src="/huyml/Images/Shapes.svg" alt="" className="person-circle" />
                      <div className="person-text">{COPY.personRight}</div>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </div>

          <div className="preloader">
            <div className="preloader-inner">
              <div className="preloader-lotties">
                <div id="lottie-loader">
                  <HuymlLottie
                    ref={loaderLottieRef}
                    animationData={homeLoopAnimation}
                    loop={false}
                    onComplete={() => {
                      gsap.set("#lottie-loader", { opacity: 0 });
                      gsap.set("#lottie-drop", { opacity: 1 });
                      dropLottieRef.current?.play();
                    }}
                  />
                </div>
                <div id="lottie-drop">
                  <HuymlLottie
                    ref={dropLottieRef}
                    animationData={homeDropAnimation}
                    loop={false}
                    onComplete={() => {
                      finishIntroRef.current();
                    }}
                  />
                </div>
                <div id="lottie-home">
                  <HuymlLottie
                    ref={homeLottieRef}
                    animationData={homeLoopAnimation}
                    loop
                    autoplay={false}
                  />
                </div>
              </div>
            </div>

            <footer className="footer">
              <div className="container">
                <div className="footer-flex">
                  <p className="footer-content">{COPY.footerLine1}</p>
                  <p className="footer-content">{COPY.footerLine2}</p>
                </div>
              </div>
            </footer>
          </div>
        </main>
      </div>

      <div className="menuMobile">
        <div className="container">
          <div className="menuMobile-wrap">
            <ul className="menuMobile-list">
              {MENU_ITEMS.map((item) => (
                <MobileMenuLink
                  key={item.menu}
                  number={item.number}
                  label={item.label}
                  href={item.href}
                  firstLetter={item.label[0]}
                />
              ))}
            </ul>
            <div className="menuMobile-credit">
              <div className="menuMobile-credit__inner">
                <div className="menuMobile-col1">
                  <p className="menuMobile-text">{COPY.mobileCreditTitle}</p>
                </div>
                <div className="menuMobile-col1">
                  {COPY.mobileCredits.slice(0, 2).map((item) => (
                    <div key={item.label} className="menuMobile-type">
                      <p className="menuMobile-grey">{item.label}</p>
                      <p className="menuMobile-text">{item.value}</p>
                    </div>
                  ))}
                </div>
                <div className="menuMobile-col1">
                  {COPY.mobileCredits.slice(2).map((item) => (
                    <div key={item.label} className="menuMobile-type">
                      <p className="menuMobile-grey">{item.label}</p>
                      <p className="menuMobile-text">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="menuMobile-footer">
              <p className="menuMobile-footer__text">{COPY.footerLine1}</p>
              <p className="menuMobile-footer__text">{COPY.footerLine2}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
