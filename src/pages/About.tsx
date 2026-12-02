import About from '../components/About'
import { usePageTitle } from '../hooks'

export default function AboutPage() {
  usePageTitle('About')
  return <About />
}
