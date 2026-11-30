import Image from "next/image";

const logos = [
  { name: "Hikvision", src: "/hikvision.webp", className: "hikvision" },
  { name: "IMOU", src: "/IMOU.webp", className: "imou" },
  { name: "Dahua", src: "/dahua.webp", className: "dahua" },
  { name: "EZVIZ", src: "/Ezviz.webp", className: "ezviz" },
  { name: "UNV", src: "/uniview.webp", className: "unv" },
  { name: "AMT", src: "/AMT.webp", className: "amt" },
  { name: "ZKTeco", src: "/zkteco.webp", className: "zkteco" },
  { name: "Tiandy", src: "/tinady.webp", className: "tiandy" },
  { name: "Tenda", src: "/Tenda.webp", className: "tenda" },
  { name: "NEMTEK", src: "/nemtck.webp", className: "nemtek" },
  { name: "MERCUSYS", src: "/Mercusys.webp", className: "mercusys" },
  { name: "Ruijie", src: "/ruijie.webp", className: "ruijie" },
];

export default function BrandSection() {
  return (
    <section className="brand-section py-0">
      <div className="brand-title">
        <h2>Trusted Security, Networking &amp; Solar Brands</h2>
      </div>

      <div className="brand-container">
        {logos.map((logo) => (
          <div key={logo.name} className={`brand-logo ${logo.className}`}>
            <Image
              src={logo.src}
              alt={`${logo.name} technology brand logo`}
              fill
              sizes="(max-width: 480px) 42vw, (max-width: 767px) 40vw, 25vw"
              style={{ objectFit: "contain" }}
            />
          </div>
        ))}

        <div className="brand-center-content">
          <h3>
            AUTHORIZED DISTRIBUTOR OF
            <br />
            ALL INDUSTRY LEADING BRANDS
          </h3>
        </div>
      </div>

      <style jsx>{`
        /* MAIN SECTION */
        .brand-section {
          width: 100%;
          padding: 25px 15px 10px;
          background: #fff;
          overflow: hidden;
        }

        /* SECTION TITLE */
        .brand-title {
          text-align: center;
          margin-bottom: 15px;
        }

        .brand-title h2 {
          font-size: clamp(24px, 3vw, 36px);
          font-weight: 700;
          color: #111;
          margin: 0;
        }
        .brand-container {
          position: relative;
          width: 100%;
          max-width: 1400px;
          aspect-ratio: 1440 / 520;
          margin: 0 auto;
        }

        /* COMMON LOGO */
        .brand-logo {
          position: absolute;
          height: 16%;
        }

        /* FIRST ROW */
        .hikvision {
          top: 5%;
          left: 10%;
          width: 27%;
        }

        .imou {
          top: 2%;
          left: 43%;
          width: 13%;
        }

        .dahua {
          top: 0;
          right: 8%;
          width: 18%;
        }

        /* SECOND ROW */
        .ezviz {
          top: 19%;
          left: 25%;
          width: 10%;
        }

        .unv {
          top: 17%;
          right: 25%;
          width: 10%;
        }

        /* THIRD ROW */
        .zkteco {
          top: 35%;
          left: 10%;
          width: 15%;
        }

        .amt {
          top: 35%;
          right: 5%;
          width: 20%;
        }

        /* CENTER HEADING */
        .brand-center-content {
          position: absolute;
          top: 40%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 48%;
          text-align: center;
          z-index: 2;
        }

        .brand-center-content h3 {
          margin: 0;
          font-size: clamp(17px, 2.1vw, 30px);
          font-weight: 400;
          line-height: 1.4;
          color: #111;
          white-space: nowrap;
        }

        /* FOURTH ROW */
        .brand-section .tiandy {
          top: 53%;
          left: 29%;
          width: 10%;
        }

        .brand-section .tenda {
          top: 53%;
          right: 29%;
          width: 10%;
        }

        /* FIFTH ROW - BALANCED */
        .brand-section .nemtek {
          top: 73%;
          left: 13%;
          width: 15%;
        }

        .brand-section .mercusys {
          top: 73%;
          left: 42.5%;
          width: 15%;
        }

        .brand-section .ruijie {
          top: 73%;
          right: 13%;
          width: 15%;
        }

        /* TABLET */
        @media (min-width: 768px) and (max-width: 1100px) {
          .brand-container {
            aspect-ratio: 1200 / 620;
          }

          .brand-logo {
            height: 13%;
          }

          .brand-center-content {
            width: 48%;
          }

          .brand-center-content h3 {
            font-size: clamp(15px, 2vw, 22px);
            white-space: normal;
          }

          .ezviz {
            left: 20%;
            width: 13%;
          }

          .unv {
            right: 20%;
            width: 13%;
          }

          .tiandy {
            left: 25%;
            width: 13%;
          }

          .tenda {
            right: 25%;
            width: 13%;
          }
        }

        /* MOBILE RESPONSIVE */
        @media (min-width: 501px) and (max-width: 767px) {
          .brand-section {
            padding: 20px 12px !important;
          }

          .brand-section .brand-container {
            display: grid !important;
            width: 100% !important;
            max-width: 500px;
            margin: 0 auto;
            aspect-ratio: auto !important;

            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;

            grid-template-areas:
              "title title"
              "hikvision dahua"
              "imou ezviz"
              "unv amt"
              "heading heading"
              "zkteco tiandy"
              "tenda tenda"
              "nemtek mercusys"
              "ruijie ruijie" !important;

            gap: 18px 12px !important;
          }

          .brand-section .brand-title {
            grid-area: title;
            margin: 0 0 8px !important;
          }

          .brand-section .brand-title h2 {
            font-size: 25px !important;
            margin: 0 !important;
          }

          .brand-section .brand-logo {
            position: relative !important;
            inset: auto !important;

            width: 100% !important;
            height: auto !important;
            aspect-ratio: 2.4 / 1;

            max-width: 190px;
            justify-self: center;
            align-self: center;
          }

          .brand-section .hikvision {
            grid-area: hikvision;
          }
          .brand-section .dahua {
            grid-area: dahua;
          }
          .brand-section .imou {
            grid-area: imou;
          }
          .brand-section .ezviz {
            grid-area: ezviz;
          }
          .brand-section .unv {
            grid-area: unv;
          }
          .brand-section .amt {
            grid-area: amt;
          }
          .brand-section .zkteco {
            grid-area: zkteco;
          }
          .brand-section .tiandy {
            grid-area: tiandy;
          }
          .brand-section .tenda {
            grid-area: tenda;
          }
          .brand-section .nemtek {
            grid-area: nemtek;
          }
          .brand-section .mercusys {
            grid-area: mercusys;
          }

          .brand-section .ruijie {
            grid-area: ruijie;
            width: 45% !important;
          }

          .brand-section .brand-center-content {
            grid-area: heading;

            position: relative !important;
            inset: auto !important;
            transform: none !important;

            width: 100% !important;
            padding: 12px 0 !important;
            text-align: center;
          }

          .brand-section .brand-center-content h3 {
            font-size: clamp(15px, 4vw, 20px) !important;
            line-height: 1.5 !important;
            white-space: normal !important;
            margin: 0 !important;
          }
        }

        /* MOBILE - BELOW 500px */
        /* Preserve original scattered design */

        @media (max-width: 500px) {
          .brand-section {
            padding: 15px 10px !important;
            overflow: hidden;
            height: 57vh !important;
          }

          .brand-section .brand-container {
            position: relative !important;
            display: block !important;
            width: 100% !important;
            max-width: 440px !important;
            height: auto !important;
            aspect-ratio: 440 / 460 !important;
            margin: 0 auto !important;
        }

          /* Common logo styling */
          .brand-section .brand-logo {
            position: absolute !important;

            height: 9% !important;
            max-width: none !important;

            aspect-ratio: auto !important;

            transform: none !important;
          }

          /* First row */
          .brand-section .hikvision {
            top: 3% !important;
            left: 3% !important;
            width: 30% !important;
          }

          .brand-section .dahua {
            top: 3% !important;
            right: 3% !important;
            width: 25% !important;
          }

          .brand-section .imou {
            top: 2% !important;
            left: 38% !important;
            width: 23% !important;
          }

          /* Second row */
          .brand-section .ezviz {
            top: 14% !important;
            left: 14% !important;
            width: 27% !important;
          }

          .brand-section .unv {
            top: 14% !important;
            right: 14% !important;
            width: 26% !important;
          }

          /* Third row */
          .brand-section .zkteco {
            top: 30% !important;
            left: 3% !important;
            width: 29% !important;
          }

          .brand-section .amt {
            top: 30% !important;
            right: 3% !important;
            width: 27% !important;
          }

          /* Original center heading */
          .brand-section .brand-center-content {
            position: absolute !important;

            top: 35% !important;
            left: 50% !important;

            transform: translate(-50%, -50%) !important;

            width: 38% !important;
            padding: 0 !important;

            text-align: center !important;
          }

          .brand-section .brand-center-content h3 {
            font-size: clamp(13px, 3.5vw, 17px) !important;
            line-height: 1.45 !important;

            white-space: normal !important;
            margin: 0 !important;
          }

          /* Fourth row */
          .brand-section .tiandy {
            top: 50% !important;
            left: 5% !important;
            width: 29% !important;
          }

          .brand-section .tenda {
            top: 50% !important;
            right: 5% !important;
            width: 29% !important;
          }

          /* Bottom row - three balanced logos */
          .brand-section .nemtek {
            top: 65% !important;
            left: 2% !important;
            width: 29% !important;
          }

          .brand-section .mercusys {
            top: 65% !important;
            left: 35.5% !important;
            width: 29% !important;
          }

          .brand-section .ruijie {
            top: 65% !important;
            right: 2% !important;
            width: 29% !important;
          }
        }

        /* Extra small screens */
        @media (max-width: 360px) {
          .brand-section .brand-container {
            aspect-ratio: 360 / 460 !important;
          }

          .brand-section .brand-center-content {
            width: 60% !important;
          }

          .brand-section .brand-center-content h3 {
            font-size: 13px !important;
          }
        }
      `}</style>
    </section>
  );
}
