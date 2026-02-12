import { Link } from 'react-router-dom';
import Button from '../../components/Button/Button';
import styles from './QuemSomos.module.scss';

function QuemSomos() {
  const valores = [
    {
      id: 1,
      titulo: 'Impacto Real',
      descricao: 'Focamos em ações que geram transformação sustentável nas comunidades.'
    },
    {
      id: 2,
      titulo: 'Transparência',
      descricao: 'Todas as nossas ações são documentadas e compartilhadas com clareza.'
    },
    {
      id: 3,
      titulo: 'Colaboração',
      descricao: 'Acreditamos que juntos podemos ir mais longe e fazer mais.'
    }
  ];

  return (
    <section className={styles.quemSomosSection}>
      <div className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Quem Somos</h1>
          <p className={styles.heroSubtitle}>
            Conectando pessoas e empresas a ações que transformam vidas
          </p>
        </div>
      </div>

      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.textSection}>
            <h2 className={styles.sectionTitle}>
              Como a Connect atua em projetos sociais
            </h2>

            <div className={styles.paragraphs}>
              <p>
                A Connect é uma iniciativa que conecta empresas, pessoas e
                organizações sociais com um propósito em comum: gerar impacto positivo
                e transformar realidades. Atuamos no desenvolvimento e apoio a
                projetos sociais nas áreas de educação, inclusão, tecnologia, esporte
                e assistência social, sempre com foco em impacto real e sustentável.
              </p>

              <p>
                Há anos, trabalhamos aproximando quem quer ajudar de quem precisa,
                promovendo ações sociais estruturadas, transparentes e alinhadas às
                necessidades das comunidades. Acreditamos que a transformação acontece
                quando propósito, colaboração e responsabilidade caminham juntos.
              </p>

              <p>
                Nosso compromisso é conectar boas causas a quem deseja fazer a
                diferença, criando pontes entre empresas, voluntários e projetos
                sociais que realmente transformam vidas.
              </p>
            </div>
          </div>

          <div className={styles.valoresSection}>
            <h2 className={styles.sectionTitle}>Nossos Valores</h2>
            <div className={styles.valoresGrid}>
              {valores.map((valor) => (
                <div key={valor.id} className={styles.valorCard}>
                  <h3>{valor.titulo}</h3>
                  <p>{valor.descricao}</p>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.ctaSection}>
            <h2>Faça parte dessa transformação</h2>
            <p>Conheça nossas ações e escolha como você quer fazer a diferença.</p>
            <Link to="/acoes">
              <Button variant="primary" size="large">
                Ver Ações Disponíveis
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default QuemSomos;
