"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function AnimatedAvatar() {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const dom = {
      face: wrap.querySelector<SVGGElement>(".face"),
      eyes: Array.from(wrap.querySelectorAll<SVGPathElement>(".eye-open")),
      innerFace: wrap.querySelector<SVGGElement>(".inner-face"),
      hairFront: wrap.querySelector<SVGPathElement>(".hair-front"),
      hairBack: wrap.querySelector<SVGPathElement>(".hair-back"),
      shadows: Array.from(
        wrap.querySelectorAll<SVGPathElement>(".avatar-shadow"),
      ),
      ears: Array.from(wrap.querySelectorAll<SVGGElement>(".avatar-ear")),
      eyebrowLeft: wrap.querySelector<SVGPathElement>(".eyebrow-left"),
      eyebrowRight: wrap.querySelector<SVGPathElement>(".eyebrow-right"),
      head: wrap.querySelector<SVGGElement>(".head"),
    };

    if (
      !dom.face ||
      !dom.innerFace ||
      !dom.hairFront ||
      !dom.hairBack ||
      !dom.eyebrowLeft ||
      !dom.eyebrowRight ||
      !dom.head
    ) {
      return;
    }

    let animationFrame = 0;

    const updateScreenCoords = (event: MouseEvent) => {
      cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(() => {
        const x = (event.clientX / window.innerWidth - 0.5) * 2;
        const y = (event.clientY / window.innerHeight - 0.5) * 2;

        dom.head?.setAttribute(
          "transform",
          `rotate(${x * 3} 105 95) translate(${x * 1.5} ${y})`,
        );
        dom.face?.setAttribute(
          "transform",
          `translate(${x * 3.5} ${y * 3})`,
        );
        dom.innerFace?.setAttribute(
          "transform",
          `translate(${x * 1.5} ${y * 1.5})`,
        );
        dom.eyes.forEach((eye) => {
          eye.setAttribute("transform", `translate(${x * 5} ${y * 4})`);
        });
        dom.hairFront?.setAttribute(
          "transform",
          `translate(${x * 1.4} ${y})`,
        );
        dom.hairBack?.setAttribute(
          "transform",
          `translate(${-x * 1.5} ${-y * 1.2})`,
        );
        dom.shadows.forEach((shadow) => {
          shadow.setAttribute(
            "transform",
            `translate(${-x * 1.2} ${-y})`,
          );
        });
        dom.ears.forEach((ear) => {
          ear.setAttribute(
            "transform",
            `translate(${-x * 2} ${-y * 2.5})`,
          );
        });
        dom.eyebrowLeft?.setAttribute(
          "transform",
          `translate(${x} ${y * 3})`,
        );
        dom.eyebrowRight?.setAttribute(
          "transform",
          `translate(${x} ${y * 3})`,
        );
      });
    };

    window.addEventListener("mousemove", updateScreenCoords);

    const ctx = gsap.context(() => {
      gsap.set(".avatar-bg", { transformOrigin: "50% 50%" });
      gsap.set(".ear-right", { transformOrigin: "0% 50%" });
      gsap.set(".ear-left", { transformOrigin: "100% 50%" });

      const intro = gsap.timeline({ delay: 0.35 });
      intro
        .from(".avatar-bg", {
          scale: 0.75,
          opacity: 0,
          duration: 0.8,
          ease: "back.out(1.7)",
        })
        .fromTo(
          ".avatar-me",
          { y: 180 },
          { y: 0, duration: 1.15, ease: "elastic.out(0.7, 0.45)" },
          0.2,
        )
        .from(
          ".head, .avatar-hair, .avatar-shadow",
          { yPercent: 20, duration: 0.9, ease: "elastic.out(0.7, 0.35)" },
          0.38,
        )
        .from(
          ".ear-right",
          { rotate: 35, yPercent: 10, duration: 0.9, ease: "back.out(3)" },
          0.48,
        )
        .from(
          ".ear-left",
          { rotate: -35, yPercent: 10, duration: 0.9, ease: "back.out(3)" },
          0.48,
        )
        .from(
          ".glasses",
          { yPercent: -25, opacity: 0, duration: 0.7, ease: "back.out(2.5)" },
          0.62,
        );

      const blink = gsap.timeline({ repeat: -1, repeatDelay: 4.5, delay: 1.8 });
      blink
        .set(".eye-open", { opacity: 0 })
        .set(".eye-closed", { opacity: 1 })
        .set(".eye-open", { opacity: 1 }, 0.14)
        .set(".eye-closed", { opacity: 0 }, 0.14);
    }, wrap);

    return () => {
      window.removeEventListener("mousemove", updateScreenCoords);
      cancelAnimationFrame(animationFrame);
      ctx.revert();
    };
  }, []);

  return (
    <div className="avatar-wrap" ref={wrapRef}>
      <div className="avatar-decoration avatar-decoration-one" />
      <div className="avatar-decoration avatar-decoration-two" />
      <svg
        className="animated-avatar"
        viewBox="0 10 211.73 180"
        strokeLinecap="round"
        strokeLinejoin="round"
        role="img"
        aria-labelledby="avatar-title"
      >
        <title id="avatar-title">Animated illustrated portrait of Amesha</title>
        <defs>
          <clipPath id="avatar-background-clip">
            <path
              d="M39 153.73s31.57 19.71 77.26 15.21 90.18-37.23 90.36-72.33-8.82-80.28-33.59-86.29C136.84-6.57 114.13-5.82 88-2.82S34.73 11.45 16.71 48.24C-1.5 66.64-4.88 125.2 39 153.73z"
              fill="none"
            />
          </clipPath>
          <linearGradient
            id="avatar-hair-gradient"
            x1="102.94"
            y1="154.47"
            x2="102.94"
            y2="36.93"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor="#334155" />
            <stop offset="0.35" stopColor="#1e293b" />
            <stop offset="1" stopColor="#0f172a" />
          </linearGradient>
        </defs>

        <path
          className="avatar-bg"
          d="M39 153.73s31.57 19.71 77.26 15.21 90.18-37.23 90.36-72.33-10.51-57-35.28-63-50.22 17-76.31 20-60.12-15.88-78.32 2.51S-4.88 125.2 39 153.73z"
          fill="#2563eb"
        />

        <g clipPath="url(#avatar-background-clip)">
          <g className="avatar-me">
            <g className="body">
              <path
                className="avatar-shadow"
                d="M129.86 48.47s6.76 4.91 10 12.07 7 29.06 11.71 39.82 9.06 22.5 9.91 26.42 1.57 5-2.52 10.2-14.63 12-14.63 12l-11.47 6.8s14.87 9.67 17.68 19.32a71.16 71.16 0 014.34 18.79l-21.39 4.54-20.09-35.38-13-11.1-9.89-78.38z"
                opacity=".12"
              />
              <path
                className="avatar-shadow"
                d="M69.44 54A23.64 23.64 0 0058.91 64.27c-4.39 7.87-4.1 30.52-7.61 41.23S40.76 124.26 41.93 135s2.64 12.27 2.64 12.27a66.65 66.65 0 0114.93 1.88c7 1.89 18.42 5.48 18.42 5.48S63.6 166.53 61.84 176a67.23 67.23 0 00-2.34 18.26l20.89 1.9 16.19-34 11.42-12 1.91-75.13z"
                opacity=".12"
              />
              <path
                className="hair-back avatar-hair"
                d="M127.63 45.17c2.65 1.35 11.15 4.2 16.07 23.12 2.88 20.58 3.79 26.07 4.68 30.6s1.2 11.6 6.3 21.15.85 14.65.85 14.65l-7.63 7.08s3.45-12.65-2.63-18.13c0 0 2 14 0 17s-8.75 6.92-8.75 6.92-2.48-4.53-5.06-9.64 2.78 11 .08 12.09-18.82 6.25-30.6 3.86-21.53-5-24-5.79c0 0 2.75-1.37.77-7.62s-1-7.59-1.52-7-2.1 3-1 7.49a7.45 7.45 0 01-1.92 7.18s-7.11-4.65-12.77-5.21A51.35 51.35 0 0151 141.14s-5-11.43-.4-23.56S58 104.1 58.32 88.87s2.41-34.66 20.41-45 38.14-8.47 48.9 1.3z"
                fill="url(#avatar-hair-gradient)"
              />
              <path
                className="neck"
                d="M114.26 143.16v-14a9.22 9.22 0 10-18.43 0v14c-15.27 2.84-24.74 15.08-24.74 27.33H139c0-12.24-9.5-24.49-24.74-27.33z"
                fill="#f1d9ca"
              />
              <path
                d="M105.61 167c-30.17 0-25.36-40-25.36 15.84h25.35l25-2.14c-.05-55.79 5.17-13.7-24.99-13.7z"
                fill="#fff"
                stroke="#292832"
                strokeWidth=".5"
              />
              <path d="M95.82 142.87c-16 1.84-29.37 19.5-29.37 40h29.37z" fill="#292832" />
              <path d="M114.23 142.67c15.76 1.85 29 19.6 29 40.2h-29z" fill="#292832" />
            </g>

            <path
              className="avatar-shadow"
              d="M95.82 122.36h18.41v14.31s-10.5 5.54-18.41 0z"
              fill="#e9bfa9"
            />

            <g className="head">
              <g className="ear-left avatar-ear">
                <path
                  d="M63.52 105.14A8.21 8.21 0 0072 113.2a8.36 8.36 0 008.51-8.1A8.21 8.21 0 0072 97a8.36 8.36 0 00-8.48 8.14z"
                  fill="#f1d9ca"
                />
                <path
                  d="M68.54 104.48a17 17 0 014.14.41c1.07.31 1.94 1 3 1.31a.39.39 0 00.43-.57c-1.15-2.38-5.49-1.86-7.58-1.67a.26.26 0 000 .52z"
                  fill="#c59f8f"
                />
              </g>
              <g className="ear-right avatar-ear">
                <path
                  d="M144.37 105.24a8.2 8.2 0 01-8.37 8.06 8.35 8.35 0 01-8.51-8.1 8.21 8.21 0 018.42-8.06 8.35 8.35 0 018.46 8.1z"
                  fill="#f1d9ca"
                />
                <path
                  d="M139.6 104c-2.1-.19-6.43-.72-7.59 1.67a.39.39 0 00.44.57c1.07-.26 1.92-1 3-1.31a17.51 17.51 0 014.15-.41.26.26 0 000-.52z"
                  fill="#c59f8f"
                />
              </g>

              <g className="face">
                <rect
                  x="73.99"
                  y="48.26"
                  width="61.54"
                  height="80.49"
                  rx="26.08"
                  transform="rotate(180 104.76 88.5)"
                  fill="#f1d9ca"
                />
                <g className="inner-face">
                  <path
                    className="eyebrow-right"
                    d="M120.73 79a9 9 0 00-4-1.22 9.8 9.8 0 00-4.19.87"
                    fill="none"
                    stroke="#9e796f"
                    strokeWidth="1.04"
                  />
                  <path
                    className="eyebrow-left"
                    d="M97.12 79.41a9.53 9.53 0 00-4-1.11 10.58 10.58 0 00-4.2.76"
                    fill="none"
                    stroke="#9e796f"
                    strokeWidth="1.04"
                  />
                  <path
                    d="M97 107.52s7.06 4.62 14 1.59"
                    fill="none"
                    stroke="#a77c72"
                    strokeWidth="1.04"
                  />
                  <g className="avatar-eyes">
                    <path
                      className="eye-open"
                      d="M89.48 87.37c-.07 2.08 1.25 3.8 2.94 3.85s3.1-1.59 3.16-3.67-1.25-3.8-2.94-3.85-3.1 1.59-3.16 3.67z"
                      fill="#292832"
                    />
                    <path
                      className="eye-open"
                      d="M113.67 87.37c-.07 2.08 1.25 3.8 2.94 3.85s3.1-1.59 3.16-3.67-1.25-3.8-2.94-3.85-3.1 1.59-3.16 3.67z"
                      fill="#292832"
                    />
                    <path
                      className="eye-closed"
                      d="M114.11 88a5.72 5.72 0 002.48.72 6.46 6.46 0 002.59-.45"
                      opacity="0"
                      fill="none"
                      stroke="#292832"
                      strokeWidth="1.04"
                    />
                    <path
                      className="eye-closed"
                      d="M89.85 88a5.77 5.77 0 002.56.3 6.48 6.48 0 002.49-.87"
                      opacity="0"
                      fill="none"
                      stroke="#292832"
                      strokeWidth="1.04"
                    />
                  </g>
                  <path
                    d="M102.39 98.13s3.09 1.55 5.78 0"
                    fill="none"
                    stroke="#d4ad9e"
                  />
                  <path
                    className="glasses"
                    d="M133.54 81.76c-4.7-1.42-15.29-2.42-19.83-.45-5.82 2.17-3.18 1.57-8.55 1.17-5.36.4-2.74 1-8.55-1.18-7.3-2.55-15.58-.24-22.25.72v2.75c2.46.24 1.26 6.78 3.06 10.32 2.13 7.23 12.69 9.55 18.19 5.49 3.9-2 7.08-10.32 7.21-12.86 0-1.64 4.15-2.57 4.61.24.11 2.53 3.42 10.69 7.28 12.62 5.5 4 16 1.74 18.17-5.49 1.8-3.54 1.69-9.92 2.88-10.32s.74-2.67 0-2.75-1.02-.1-2.22-.26zM97.25 97.49C90.94 104.81 79 101.2 78 92.3c-.7-2.62-1-7.3 1.27-9.12s6.88-1.87 9.23-2c11.14-.26 16.62 5.6 8.75 16.31zm35.12-5.19c-3.71 17.2-27.26 7.42-22.09-7.36 1.87-3.11 9.09-3.84 11.55-3.73 8.07-.04 12.7 1.79 10.54 11.09z"
                    fill="#575266"
                    opacity=".65"
                  />
                  <path
                    d="M89.9 98.17a2.66 2.66 0 01-1.55-.93 3.73 3.73 0 01-.76-3.12 3 3 0 011-1.56 2 2 0 011.4-.42 3 3 0 012.5 2.72 3.19 3.19 0 01.11 1.12 2.1 2.1 0 01-1.77 2.21 2.07 2.07 0 01-.93-.02z"
                    fill="#eab49f"
                  />
                  <path
                    d="M118.93 98.19a2.09 2.09 0 01-1.77-2.19 3.58 3.58 0 01.1-.91v-.21a3 3 0 012.51-2.72 2 2 0 011.4.42 3 3 0 011 1.56 3.73 3.73 0 01-.76 3.12 2.66 2.66 0 01-1.55.93 2.08 2.08 0 01-.93 0z"
                    fill="#eab49f"
                  />
                </g>
                <path
                  className="hair-front avatar-hair"
                  d="M134.1 57.61C129.22 51.79 118 45 115.33 44.84s-13-1.87-20.65 0-16 4.51-18.77 8.26-6.17 18-4.77 24.41c0 0 3-3.09 10.46-5.73 0 0 .74-6.33 1.45-7.18a32.29 32.29 0 00-.1 6.73 59.67 59.67 0 018.22-2 37 37 0 01.25-8.11 67.11 67.11 0 00.54 8c2-.32 4.18-.59 6.52-.78 0 0 .18-2.82.61-5.5 0 0 .28 3.33.6 5.42 1.78-.12 3.64-.19 5.62-.21a76.76 76.76 0 019.11.45c-.05-2.15 0-6.82-.22-7.36s1.07 2.06 1.54 7.52a51.14 51.14 0 018.84 1.92c.23-2.37.41-5.93-.3-7.88 0 0 2.1 5 1.9 8.42 8.36 3 11.06 7.25 11.06 7.25s1.77-15.04-3.13-20.86z"
                  fill="url(#avatar-hair-gradient)"
                />
              </g>
            </g>
          </g>
        </g>
      </svg>
      <div className="avatar-note">
        <span />
        Move your cursor
      </div>
    </div>
  );
}
