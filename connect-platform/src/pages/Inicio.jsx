import { Link } from 'react-router-dom';
import Button from '../../components/Button/Button';
import ImgInicial from '../../assets/img-tela-inicial.png';
import styles from './Inicio.module.scss';

function Inicio() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroContainer}>
        <div className={styles.content}>
          <h1 className={styles.title}>
            Projetos Sociais que transformam
          </h1>
          <p className={styles.description}>
            Conectamos sua empresa com projetos sociais impactantes. Juntos,
            criamos mudanças reais na comunidade.
          </p>
          <div className={styles.ctaButtons}>
            <Link to="/acoes">
              <Button variant="primary" size="large">
                Ver Ações
              </Button>
            </Link>
            <Link to="/quem-somos">
              <Button variant="outline" size="large">
                Saiba Mais
              </Button>
            </Link>
          </div>
        </div>

        <div className={styles.imageContainer}>
          <img 
            src={ImgInicial} 
            alt="Pessoas trabalhando juntas em projetos sociais" 
            className={styles.image}
          />
        </div>
      </div>
    </section>
  );
}

export default Inicio;
