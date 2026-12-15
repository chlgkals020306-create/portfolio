import { profile } from '../../data/profile.js';
import './AboutSheet.css';

/**
 * ABOUT ME 창 내용 — 이력서형 에디토리얼 레이아웃.
 *  상단: 연도 · Designed by · 분야
 *  왼쪽: 사진 · "디자이너 —— 이름 입니다." · 연락처
 *  오른쪽: Education / Awards / Experience / Skills (날짜·레벨 우측 정렬)
 * 창이 좁아지면(모바일 포함) 한 열로 쌓입니다. 내용은 data/profile.js 에서 수정하세요.
 */
export default function AboutSheet() {
  return (
    <article className="about">
      <header className="about__meta">
        <span>{profile.year}</span>
        <span>
          Designed by
          <br />
          {profile.name}
        </span>
        <ul>
          {profile.fields.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </header>

      <div className="about__grid">
        <section className="about__intro">
          <figure className="about__photo">
            <img src={profile.photo} alt={`${profile.koreanName} 프로필 사진`} draggable="false" />
          </figure>

          <h1 className="about__headline">
            <span className="about__line">
              디자이너 <i aria-hidden="true" />
            </span>
            <span className="about__line">
              <strong>{profile.koreanName}</strong> 입니다.
            </span>
          </h1>

          <dl className="about__contact">
            <div>
              <dt>Call</dt>
              <dd>
                <a href={`tel:${profile.phone.replace(/-/g, '')}`}>{profile.phone}</a>
              </dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </dd>
            </div>
          </dl>
        </section>

        <div className="about__cv">
          <ResumeSections />
        </div>
      </div>
    </article>
  );
}

/** Education · Awards · Experience · Skills — RESUME 창에서도 재사용 */
export function ResumeSections() {
  const sections = [
    { title: 'Education', rows: profile.education.map((r) => [r.title, r.date]) },
    { title: 'Awards', rows: profile.awards.map((r) => [r.title, r.date]) },
    { title: 'Experience', rows: profile.experience.map((r) => [r.title, r.date]) },
    { title: 'Skills', rows: profile.skills.map((r) => [r.title, r.level]) },
  ].filter((s) => s.rows.length);

  return sections.map((s) => (
    <section key={s.title} className="cv">
      <h2 className="cv__title">{s.title}</h2>
      <ul className="cv__list">
        {s.rows.map(([title, side]) => (
          <li key={title}>
            <span>{title}</span>
            <span className="cv__side">{side}</span>
          </li>
        ))}
      </ul>
    </section>
  ));
}
