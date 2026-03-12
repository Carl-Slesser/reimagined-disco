import styles from './About.module.css'

const founders = [
  {
    name: 'Carl Slesser',
    role: 'Co-founder',
    bio: 'Carl brings years of experience in production and A&R to Grounded Records. His focus is on discovering and developing artists who push boundaries while staying true to their sound.',
    image: null,
  },
  {
    name: 'Simon Firmin',
    role: 'Co-founder',
    bio: 'Simon oversees creative direction and label operations. From studio sessions to release strategy, he works to give every Grounded release the platform it deserves.',
    image: null,
  },
]

export default function About() {
  return (
    <div className={styles.about}>
      <section className={styles.intro}>
        <img src="/logo.png" alt="Grounded Records" className={styles.introLogo} />
        <h1 className={styles.title}>About us</h1>
        <p className={styles.tagline}>
          Grounded Records was founded by Carl Slesser and Simon Firmin—two people who believe great music comes from staying grounded and putting the art first.
        </p>
      </section>

      <section className={styles.founders}>
        {founders.map((founder) => (
          <article key={founder.name} className={styles.profile}>
            <div className={styles.profileImage}>
              {founder.image ? (
                <img src={founder.image} alt={founder.name} />
              ) : (
                <div className={styles.placeholder} aria-hidden>
                  <span>{founder.name.split(' ').map((n) => n[0]).join('')}</span>
                </div>
              )}
            </div>
            <div className={styles.profileBody}>
              <h2 className={styles.profileName}>{founder.name}</h2>
              <p className={styles.profileRole}>{founder.role}</p>
              <p className={styles.profileBio}>{founder.bio}</p>
            </div>
          </article>
        ))}
      </section>
    </div>
  )
}
