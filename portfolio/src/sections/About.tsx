import LogoLoop from '../components/LogoLoop'
import { ABOUT_LINES } from '../content'

const STACK_LOGOS = [
  {
    src: '/logos/huggingface.svg',
    alt: 'Hugging Face',
    title: 'Hugging Face',
  },
  {
    src: '/logos/python.svg',
    alt: 'Python',
    title: 'Python',
  },
  {
    src: '/logos/pytorch.svg',
    alt: 'PyTorch',
    title: 'PyTorch',
  },
  {
    src: '/logos/tensorflow.svg',
    alt: 'TensorFlow',
    title: 'TensorFlow',
  },
  {
    src: '/logos/keras.svg',
    alt: 'Keras',
    title: 'Keras',
  },
  {
    src: '/logos/pydantic.svg',
    alt: 'Pydantic',
    title: 'Pydantic',
  },
  {
    src: '/logos/postgresql.svg',
    alt: 'PostgreSQL',
    title: 'PostgreSQL',
  },
  {
    src: '/logos/googlecolab.svg',
    alt: 'Google Colab',
    title: 'Google Colab',
  },
]

export function About() {
  return (
    <section className="destination" data-dest="about" aria-labelledby="about-title">
      <span className="sector-tag reveal">02 · ABOUT</span>
      <div className="dest-inner">
        <div className="split">
          <h2 id="about-title" className="section-title reveal">
            Developer
            <br />
            background
          </h2>
          <div className="about-copy reveal">
            <p className="lead">{ABOUT_LINES[0]}</p>
            <p>{ABOUT_LINES[1]}</p>
          </div>
        </div>
        <div className="about-logos reveal">
          <LogoLoop
            logos={STACK_LOGOS}
            speed={90}
            logoHeight={30}
            gap={38}
            fadeOut
            fadeOutWidth={0.08}
            scaleOnHover
            labels="below"
            draggable={false}
            ariaLabel="Technologies and frameworks I work with"
          />
        </div>
      </div>
    </section>
  )
}
