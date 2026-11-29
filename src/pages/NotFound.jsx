import { ArrowLeft, Compass } from 'lucide-react'
import usePageMeta from '../hooks/usePageMeta'
import Button from '../components/Button'
import { LogoMark } from '../components/Logo'
import Reveal from '../components/Reveal'

export default function NotFound() {
  usePageMeta({ title: 'Page Not Found', description: 'The page you are looking for could not be found.' })
  return (
    <section className="ambient relative grid min-h-[100svh] place-items-center bg-mist px-5 pb-16 pt-32">
      <Reveal className="glass max-w-lg rounded-[36px] p-10 text-center sm:p-14">
        <LogoMark className="mx-auto h-14 w-auto" />
        <p className="mt-8 font-serif text-7xl text-navy">404</p>
        <h1 className="mt-3 text-2xl font-bold text-navy">This page could not be found.</h1>
        <p className="mt-3 leading-relaxed text-slate">The address may have changed. Let's get you back on track.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Button to="/" iconLeft={ArrowLeft}>
            Back to Home
          </Button>
          <Button to="/projects" variant="outline" iconLeft={Compass}>
            View Projects
          </Button>
        </div>
      </Reveal>
    </section>
  )
}
