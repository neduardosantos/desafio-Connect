import { useState } from 'react';
import Card from '../../components/Card/Card';
import Mutirao from '../../assets/mutirao.png';
import Aulas from '../../assets/aulas.png';
import Esporte from '../../assets/esporte.png';
import Familia from '../../assets/familia.png';
import Futuro from '../../assets/futuro.png';
import Conecta from '../../assets/conecta.png';
import styles from './AcoesDaConnect.module.scss';

function AcoesDaConnect() {
  const [acoes] = useState([
    {
      id: 1,
      imagem: Mutirao,
      titulo: 'Mutirão de Reciclagem',
      informacao: 'Coletar materiais recicláveis e orientar sobre descarte consciente.',
      botao: 'Quero Participar',
      tipo: 'participar'
    },
    {
      id: 2,
      imagem: Aulas,
      titulo: 'Aulas de Tecnologia',
      informacao: 'Ensinar noções básicas de informática, internet segura e programação. Preparar jovens para o mercado de trabalho digital.',
      botao: 'Quero Participar',
      tipo: 'participar'
    },
    {
      id: 3,
      imagem: Esporte,
      titulo: 'Esporte e Inclusão',
      informacao: 'Organizar treinos e jogos que incentivem a participação de todos. Promover disciplina, saúde e trabalho em equipe entre jovens.',
      botao: 'Quero Participar',
      tipo: 'participar'
    },
    {
      id: 4,
      imagem: Familia,
      titulo: 'Instituto Grande Família',
      informacao: 'Contribua com alimentos não perecíveis e ajude famílias em situação de vulnerabilidade.',
      botao: 'Quero Doar',
      tipo: 'doar'
    },
    {
      id: 5,
      imagem: Futuro,
      titulo: 'Projeto Futuro na Escola',
      informacao: 'Doe livros, cadernos, lápis, mochilas e canetas para ajudar jovens a continuarem seus estudos com mais estrutura.',
      botao: 'Quero Doar',
      tipo: 'doar'
    },
    {
      id: 6,
      imagem: Conecta,
      titulo: 'Instituto Conecta Jovem',
      informacao: 'Doe computadores usados, tablets ou celulares em bom estado para permitir que jovens tenham acesso ao mundo digital.',
      botao: 'Quero Doar',
      tipo: 'doar'
    }
  ]);

  const handleAcaoClick = (acao) => {
    alert(`Você escolheu: ${acao.titulo}!`);
  };

  return (
    <section className={styles.acoesSection}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>Ações da Connect</h1>
          <p className={styles.description}>
            Junte-se a quem acredita na mudança. Apoie, participe e transforme
            vidas através de ações sociais que geram impacto real nas comunidades.
          </p>
        </div>

        <div className={styles.grid}>
          {acoes.map((acao) => (
            <Card
              key={acao.id}
              image={acao.imagem}
              title={acao.titulo}
              description={acao.informacao}
              buttonText={acao.botao}
              buttonVariant={acao.tipo === 'doar' ? 'accent' : 'primary'}
              onButtonClick={() => handleAcaoClick(acao)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default AcoesDaConnect;
