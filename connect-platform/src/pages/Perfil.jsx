import ImgPerfil from '../../assets/perfil.jpeg';
import styles from './Perfil.module.scss';

function Perfil() {
  const interesses = ['Educação', 'Meio Ambiente', 'Assistência Social', 'Design'];

  const estatisticas = [
    { label: 'Projetos Participados', valor: '12' },
    { label: 'Horas Voluntárias', valor: '156' },
    { label: 'Pessoas Impactadas', valor: '340+' }
  ];

  return (
    <section className={styles.perfilSection}>
      <div className={styles.container}>
        <div className={styles.profileCard}>
          <div className={styles.imageSection}>
            <img 
              src={ImgPerfil} 
              alt="Foto de perfil de Karynne Moreira" 
              className={styles.profileImage}
            />
            <span className={styles.badge}>Voluntária Ativa</span>
          </div>

          <div className={styles.infoSection}>
            <div className={styles.header}>
              <h1 className={styles.name}>Karynne Moreira</h1>
              <p className={styles.bio}>
                Apaixonada por fazer a diferença na comunidade. Acredito que
                pequenas ações podem transformar vidas e estou sempre em busca de
                novas oportunidades para ajudar.
              </p>
            </div>

            <div className={styles.statsGrid}>
              {estatisticas.map((stat, index) => (
                <div key={index} className={styles.statCard}>
                  <span className={styles.statValue}>{stat.valor}</span>
                  <span className={styles.statLabel}>{stat.label}</span>
                </div>
              ))}
            </div>

            <div className={styles.contactInfo}>
              <h2>Informações de Contato</h2>
              <div className={styles.contactGrid}>
                <div className={styles.contactItem}>
                  <span className={styles.label}>Localização:</span>
                  <span>Rio de Janeiro, RJ</span>
                </div>
                <div className={styles.contactItem}>
                  <span className={styles.label}>Email:</span>
                  <span>karynnemoreira@email.com</span>
                </div>
                <div className={styles.contactItem}>
                  <span className={styles.label}>Membro desde:</span>
                  <span>Janeiro de 2022</span>
                </div>
              </div>
            </div>

            <div className={styles.interestsSection}>
              <h2>Áreas de Interesse</h2>
              <ul className={styles.interestsList}>
                {interesses.map((interesse, index) => (
                  <li key={index} className={styles.interestTag}>
                    {interesse}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Perfil;
