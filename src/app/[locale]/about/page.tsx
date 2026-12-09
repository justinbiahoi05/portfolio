import { PortfolioLink as Link } from "@/components/navigation/NavigationScroll";
import { getSiteContent } from "@/content/site";
import { requireLocale, type LocaleParams } from "@/lib/portfolio";
import { buildPageMetadata } from "@/lib/metadata";
import { PageIntro } from "@/components/shared/PageIntro";
import { ContactBanner } from "@/components/shared/ContactBanner";
import { Reveal } from "@/components/controls/Reveal";
import { ExperienceSection } from "@/components/shared/ExperienceSection";
import { ToeicResult } from "@/components/shared/ToeicResult";

export async function generateMetadata({ params }: LocaleParams) {
  const locale = requireLocale((await params).locale);
  const copy = getSiteContent(locale);
  return buildPageMetadata(
    locale,
    copy.nav.about,
    copy.aboutPageIntro,
    "/about",
  );
}
export default async function AboutPage({ params }: LocaleParams) {
  const locale = requireLocale((await params).locale);
  const copy = getSiteContent(locale);
  const engineering =
    locale === "en"
      ? [
          "Object-Oriented Programming",
          "Data Structures",
          "MVC",
          "Multithreading",
          "Client-Server Architecture",
          "TCP/IP",
          "REST APIs",
        ]
      : [
          "Lập trình hướng đối tượng",
          "Cấu trúc dữ liệu",
          "MVC",
          "Đa luồng",
          "Kiến trúc máy khách-máy chủ",
          "TCP/IP",
          "REST APIs",
        ];
  const skills = [
    ["Java", "Dart", "Python", "SQL"],
    engineering,
    [
      "Flutter",
      "Android",
      "Android Native APIs",
      "BLoC",
      "JavaFX",
      "JDBC",
      "MySQL",
      "Firebase",
    ],
    ["Git", "GitHub", "Android Studio", "VS Code"],
  ];
  return (
    <>
      <PageIntro
        number="01"
        eyebrow={copy.nav.about}
        title={copy.aboutTitle}
        text={copy.aboutPageIntro}
      />
      <section className="about-story split-section">
        <p className="section-label">{copy.aboutEyebrow}</p>
        <div className="story-copy">
          <p>{copy.aboutPreview}</p>
          <p>
            {locale === "en"
              ? "My project experience spans mobile applications, client-server systems, networking, multimedia processing, AI integration, and IoT. Working across these areas gives me different ways to approach a problem, from the screen a person touches to the systems behind it."
              : "Các dự án giúp mình tiếp cận ứng dụng di động, hệ thống máy khách-máy chủ, mạng máy tính, xử lý đa phương tiện, tích hợp AI và IoT. Trải nghiệm ở nhiều lĩnh vực mang lại những góc nhìn khác nhau khi giải quyết vấn đề, từ màn hình người dùng tương tác đến hệ thống vận hành phía sau."}
          </p>
          <Link className="text-link" href={`/${locale}/projects`}>
            {copy.explore}
          </Link>
        </div>
      </section>
      <Reveal>
        <ExperienceSection locale={locale} />
      </Reveal>
      <Reveal>
        <section className="education-section split-section">
          <h2 className="section-label">{copy.education}</h2>
          <div className="education-detail">
            <span className="education-period">{copy.period}</span>
            <h3>{copy.university}</h3>
            <p>{copy.degree}</p>
            <span className="gpa">{copy.gpa}</span>
            <ToeicResult locale={locale} />
          </div>
        </section>
      </Reveal>
      <section className="skills-section">
        <div className="section-heading">
          <div>
            <p className="section-label">
              <span>02</span>
              {copy.skills}
            </p>
            <h2>{copy.skillsIntro}</h2>
          </div>
        </div>
        <div className="skill-grid">
          {skills.map((items, index) => (
            <div className="skill-group" key={index}>
              <h3>{copy.skillGroups[index]}</h3>
              <ul>
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <Reveal>
        <section className="approach-section">
          <p className="section-label">{copy.approach}</p>
          <h2>{copy.approachTitle}</h2>
          <div className="approach-grid">
            {copy.approachItems.map((item, index) => (
              <div key={item.title}>
                <span className="approach-number">0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </section>
      </Reveal>
      <ContactBanner locale={locale} />
    </>
  );
}
